'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Award,
  ExternalLink,
  FileText,
  ImagePlus,
  Loader2,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { getApiBaseUrl, getAssetUrl } from '@/lib/api-config';
import {
  AWARD_CATEGORY_LABELS,
  AWARD_LEVEL_LABELS,
  AwardCategory,
  AwardItem,
  AwardLevel,
  AwardRecipientType,
  formatRecipientsSummary,
} from '@/lib/awards';

interface StaffOption {
  id: string;
  prefixTh?: string | null;
  firstNameTh: string;
  lastNameTh: string;
  departmentId?: number | null;
}

interface DepartmentOption {
  id: number;
  nameTh: string;
}

interface RecipientDraft {
  recipientType: AwardRecipientType;
  mode: 'staff' | 'manual';
  staffId: string;
  recipientName: string;
  role: string;
}

interface AwardFormState {
  title: string;
  category: AwardCategory;
  awardYear: number;
  awardLevel: AwardLevel;
  issuingOrganization: string;
  awardDate: string;
  departmentId: string;
  description: string;
  coverImage: string;
  galleryImages: string[];
  attachmentUrl: string;
  externalUrl: string;
  isFeatured: boolean;
  isPublished: boolean;
  displayOrder: number;
  recipients: RecipientDraft[];
  advisors: RecipientDraft[];
}

const currentBuddhistYear = new Date().getFullYear() + 543;

const emptyRecipient = (
  recipientType: AwardRecipientType,
  mode: 'staff' | 'manual' = 'manual',
): RecipientDraft => ({
  recipientType,
  mode,
  staffId: '',
  recipientName: '',
  role: '',
});

const createEmptyForm = (): AwardFormState => ({
  title: '',
  category: 'WORK',
  awardYear: currentBuddhistYear,
  awardLevel: 'NATIONAL',
  issuingOrganization: '',
  awardDate: '',
  departmentId: '',
  description: '',
  coverImage: '',
  galleryImages: [],
  attachmentUrl: '',
  externalUrl: '',
  isFeatured: false,
  isPublished: true,
  displayOrder: 0,
  recipients: [emptyRecipient('RECIPIENT', 'manual')],
  advisors: [],
});

export default function AdminAwardsPage() {
  const apiUrl = getApiBaseUrl();

  const [awards, setAwards] = useState<AwardItem[]>([]);
  const [staffOptions, setStaffOptions] = useState<StaffOption[]>([]);
  const [departments, setDepartments] = useState<DepartmentOption[]>([]);
  const [loading, setLoading] = useState(true);

  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [yearFilter, setYearFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<AwardFormState>(createEmptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [uploadingAttachment, setUploadingAttachment] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<AwardItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchInitialData = useCallback(async () => {
    try {
      setLoading(true);
      const [awardsRes, staffRes, deptRes] = await Promise.all([
        fetch(`${apiUrl}/api/awards/admin`, { credentials: 'include' }),
        fetch(`${apiUrl}/api/staff?limit=500`, { credentials: 'include' }),
        fetch(`${apiUrl}/api/departments`, { credentials: 'include' }),
      ]);

      if (awardsRes.ok) {
        const data = await awardsRes.json();
        setAwards(Array.isArray(data) ? data : []);
      } else {
        toast.error('ไม่สามารถโหลดข้อมูลรางวัลได้');
      }

      if (staffRes.ok) {
        const staffJson = await staffRes.json();
        const staffList = Array.isArray(staffJson)
          ? staffJson
          : Array.isArray(staffJson?.data)
            ? staffJson.data
            : [];
        setStaffOptions(staffList);
      }

      if (deptRes.ok) {
        const deptData = await deptRes.json();
        setDepartments(Array.isArray(deptData) ? deptData : []);
      }
    } catch (error) {
      console.error('Error fetching awards data:', error);
      toast.error('เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์');
    } finally {
      setLoading(false);
    }
  }, [apiUrl]);

  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);

  const availableYears = useMemo(() => {
    const years = Array.from(new Set(awards.map((a) => a.awardYear)));
    return years.sort((a, b) => b - a);
  }, [awards]);

  const filteredAwards = useMemo(() => {
    return awards.filter((item) => {
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) {
        return false;
      }
      if (yearFilter !== 'ALL' && item.awardYear !== Number(yearFilter)) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const inTitle = item.title.toLowerCase().includes(q);
        const inOrg = (item.issuingOrganization || '').toLowerCase().includes(q);
        const inRecipients = item.recipients.some((r) =>
          r.recipientName.toLowerCase().includes(q),
        );
        return inTitle || inOrg || inRecipients;
      }
      return true;
    });
  }, [awards, categoryFilter, yearFilter, searchQuery]);

  const formatStaffLabel = (s: StaffOption) =>
    `${s.prefixTh ? `${s.prefixTh} ` : ''}${s.firstNameTh} ${s.lastNameTh}`.trim();

  const openCreateModal = () => {
    setEditingId(null);
    setForm(createEmptyForm());
    setDialogOpen(true);
  };

  const openEditModal = (item: AwardItem) => {
    setEditingId(item.id);
    const recipients = item.recipients
      .filter((r) => r.recipientType === 'RECIPIENT')
      .map<RecipientDraft>((r) => ({
        recipientType: 'RECIPIENT',
        mode: r.staffId ? 'staff' : 'manual',
        staffId: r.staffId || '',
        recipientName: r.staffId ? '' : r.recipientName || '',
        role: r.role || '',
      }));

    const advisors = item.recipients
      .filter((r) => r.recipientType === 'ADVISOR')
      .map<RecipientDraft>((r) => ({
        recipientType: 'ADVISOR',
        mode: r.staffId ? 'staff' : 'manual',
        staffId: r.staffId || '',
        recipientName: r.staffId ? '' : r.recipientName || '',
        role: r.role || '',
      }));

    setForm({
      title: item.title,
      category: item.category,
      awardYear: item.awardYear,
      awardLevel: item.awardLevel,
      issuingOrganization: item.issuingOrganization || '',
      awardDate: item.awardDate ? item.awardDate.slice(0, 10) : '',
      departmentId: item.departmentId ? String(item.departmentId) : '',
      description: item.description || '',
      coverImage: item.coverImage || '',
      galleryImages: item.galleryImages || [],
      attachmentUrl: item.attachmentUrl || '',
      externalUrl: item.externalUrl || '',
      isFeatured: item.isFeatured,
      isPublished: item.isPublished,
      displayOrder: item.displayOrder,
      recipients:
        recipients.length > 0 ? recipients : [emptyRecipient('RECIPIENT', 'manual')],
      advisors,
    });
    setDialogOpen(true);
  };

  const handleUploadImage = async (
    file: File,
    target: 'cover' | 'gallery',
  ) => {
    const setBusy =
      target === 'cover' ? setUploadingCover : setUploadingGallery;
    try {
      setBusy(true);
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch(`${apiUrl}/api/upload/awards`, {
        method: 'POST',
        credentials: 'include',
        body: fd,
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'อัปโหลดรูปภาพไม่สำเร็จ');
      }
      const data = await res.json();
      if (target === 'cover') {
        setForm((prev) => ({ ...prev, coverImage: data.url }));
      } else {
        setForm((prev) => ({
          ...prev,
          galleryImages: [...prev.galleryImages, data.url],
        }));
      }
      toast.success('อัปโหลดรูปภาพสำเร็จ');
    } catch (err: any) {
      toast.error(err.message || 'อัปโหลดรูปภาพไม่สำเร็จ');
    } finally {
      setBusy(false);
    }
  };

  const handleUploadAttachment = async (file: File) => {
    try {
      setUploadingAttachment(true);
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch(`${apiUrl}/api/upload/awards/attachment`, {
        method: 'POST',
        credentials: 'include',
        body: fd,
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'อัปโหลดไฟล์แนบไม่สำเร็จ');
      }
      const data = await res.json();
      setForm((prev) => ({ ...prev, attachmentUrl: data.fileUrl }));
      toast.success('อัปโหลดเอกสารแนบสำเร็จ');
    } catch (err: any) {
      toast.error(err.message || 'อัปโหลดไฟล์แนบไม่สำเร็จ');
    } finally {
      setUploadingAttachment(false);
    }
  };

  const updateDraftList = (
    listKey: 'recipients' | 'advisors',
    index: number,
    patch: Partial<RecipientDraft>,
  ) => {
    setForm((prev) => {
      const next = [...prev[listKey]];
      next[index] = { ...next[index], ...patch };
      return { ...prev, [listKey]: next };
    });
  };

  const addDraftRow = (listKey: 'recipients' | 'advisors') => {
    setForm((prev) => ({
      ...prev,
      [listKey]: [
        ...prev[listKey],
        emptyRecipient(
          listKey === 'recipients' ? 'RECIPIENT' : 'ADVISOR',
          listKey === 'advisors' ? 'staff' : 'manual',
        ),
      ],
    }));
  };

  const removeDraftRow = (listKey: 'recipients' | 'advisors', index: number) => {
    setForm((prev) => {
      const next = prev[listKey].filter((_, i) => i !== index);
      return { ...prev, [listKey]: next };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error('กรุณาระบุชื่อรางวัลหรือผลงาน');
      return;
    }

    const mappedRecipients = [...form.recipients, ...form.advisors]
      .map((r, idx) => ({
        recipientType: r.recipientType,
        staffId: r.mode === 'staff' && r.staffId ? r.staffId : null,
        recipientName:
          r.mode === 'manual' && r.recipientName.trim()
            ? r.recipientName.trim()
            : null,
        role: r.role.trim() || null,
        sortOrder: idx,
      }))
      .filter((r) => r.staffId || r.recipientName);

    if (
      mappedRecipients.filter((r) => r.recipientType === 'RECIPIENT').length ===
      0
    ) {
      toast.error('กรุณาระบุผู้ได้รับรางวัลหรือเจ้าของผลงานอย่างน้อย 1 คน');
      return;
    }

    const payload = {
      title: form.title.trim(),
      category: form.category,
      awardYear: Number(form.awardYear),
      awardLevel: form.awardLevel,
      issuingOrganization: form.issuingOrganization.trim() || null,
      awardDate: form.awardDate ? new Date(form.awardDate).toISOString() : null,
      departmentId: form.departmentId ? Number(form.departmentId) : null,
      description: form.description.trim() || null,
      coverImage: form.coverImage || null,
      galleryImages: form.galleryImages,
      attachmentUrl: form.attachmentUrl || null,
      externalUrl: form.externalUrl.trim() || null,
      isFeatured: form.isFeatured,
      isPublished: form.isPublished,
      displayOrder: Number(form.displayOrder) || 0,
      recipients: mappedRecipients,
    };

    try {
      setSubmitting(true);
      const endpoint = editingId
        ? `${apiUrl}/api/awards/${editingId}`
        : `${apiUrl}/api/awards`;
      const method = editingId ? 'PATCH' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          Array.isArray(err.message)
            ? err.message.join(', ')
            : err.message || 'บันทึกข้อมูลไม่สำเร็จ',
        );
      }

      toast.success(
        editingId ? 'แก้ไขข้อมูลรางวัลเรียบร้อยแล้ว' : 'เพิ่มข้อมูลรางวัลเรียบร้อยแล้ว',
      );
      setDialogOpen(false);
      await fetchInitialData();
    } catch (err: any) {
      toast.error(err.message || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleFlag = async (
    item: AwardItem,
    field: 'isFeatured' | 'isPublished',
  ) => {
    try {
      const res = await fetch(`${apiUrl}/api/awards/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ [field]: !item[field] }),
      });
      if (!res.ok) throw new Error('อัปเดตสถานะไม่สำเร็จ');
      setAwards((prev) =>
        prev.map((a) =>
          a.id === item.id ? { ...a, [field]: !item[field] } : a,
        ),
      );
      toast.success('อัปเดตสถานะเรียบร้อย');
    } catch {
      toast.error('ไม่สามารถอัปเดตสถานะได้');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      const res = await fetch(`${apiUrl}/api/awards/${deleteTarget.id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('ลบข้อมูลไม่สำเร็จ');
      toast.success('ลบข้อมูลรางวัลเรียบร้อยแล้ว');
      setDeleteTarget(null);
      await fetchInitialData();
    } catch (err: any) {
      toast.error(err.message || 'ลบข้อมูลไม่สำเร็จ');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-card border border-border p-6 rounded-sm shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Award className="w-6 h-6 text-primary" />
            เชิดชูเกียรติ & ผลงานดีเด่น
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            จัดการข้อมูลผลงานดีเด่น บุคลากรดีเด่น และนักศึกษาดีเด่น รองรับผู้ได้รับรางวัลหลายคนและอาจารย์ที่ปรึกษา
          </p>
        </div>
        <Button
          onClick={openCreateModal}
          className="rounded-sm bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="w-4 h-4 mr-2" />
          เพิ่มรางวัล / ผลงานดีเด่น
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-card border border-border p-4 rounded-sm shadow-sm flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'ALL', label: 'ทั้งหมด' },
            { key: 'WORK', label: AWARD_CATEGORY_LABELS.WORK },
            { key: 'STAFF', label: AWARD_CATEGORY_LABELS.STAFF },
            { key: 'STUDENT', label: AWARD_CATEGORY_LABELS.STUDENT },
          ].map((tab) => (
            <Button
              key={tab.key}
              type="button"
              variant={categoryFilter === tab.key ? 'default' : 'outline'}
              size="sm"
              className="rounded-sm"
              onClick={() => setCategoryFilter(tab.key)}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            className="h-9 rounded-sm border border-input bg-background px-3 text-sm"
            aria-label="กรองตามปี พ.ศ."
          >
            <option value="ALL">ทุกปี พ.ศ.</option>
            {availableYears.map((y) => (
              <option key={y} value={String(y)}>
                พ.ศ. {y}
              </option>
            ))}
          </select>

          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อรางวัล, ผู้ได้รับ, หน่วยงาน..."
              className="rounded-sm pl-9"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-sm shadow-sm overflow-x-auto">
        {loading ? (
          <div className="p-12 flex items-center justify-center text-muted-foreground gap-2">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>กำลังโหลดข้อมูล...</span>
          </div>
        ) : filteredAwards.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground">
            ยังไม่มีข้อมูลรางวัลในหมวดหมู่ที่เลือก
          </div>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-xs">
              <tr>
                <th className="px-4 py-3">รางวัล / ผลงาน</th>
                <th className="px-4 py-3">หมวดหมู่</th>
                <th className="px-4 py-3">ผู้ได้รับรางวัล</th>
                <th className="px-4 py-3">ปี / ระดับ</th>
                <th className="px-4 py-3 text-center">ปักหมุดหน้าแรก</th>
                <th className="px-4 py-3 text-center">เผยแพร่</th>
                <th className="px-4 py-3 text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredAwards.map((item) => {
                const advisorCount = item.recipients.filter(
                  (r) => r.recipientType === 'ADVISOR',
                ).length;

                return (
                  <tr key={item.id} className="hover:bg-muted/30">
                    <td className="px-4 py-3 max-w-xs">
                      <div className="flex items-center gap-3">
                        {item.coverImage ? (
                          <img
                            src={getAssetUrl(item.coverImage)}
                            alt={item.title}
                            className="w-12 h-12 object-cover rounded-sm border border-border shrink-0"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-sm border border-border bg-muted flex items-center justify-center shrink-0">
                            <Award className="w-5 h-5 text-muted-foreground" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="font-semibold text-foreground line-clamp-2">
                            {item.title}
                          </div>
                          {item.issuingOrganization && (
                            <div className="text-xs text-muted-foreground truncate">
                              {item.issuingOrganization}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <Badge variant="outline" className="rounded-sm">
                        {AWARD_CATEGORY_LABELS[item.category]}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 max-w-xs">
                      <div className="text-foreground font-medium">
                        {formatRecipientsSummary(item.recipients, 'RECIPIENT')}
                      </div>
                      {advisorCount > 0 && (
                        <div className="text-xs text-muted-foreground mt-0.5">
                          ที่ปรึกษา/ผู้คุมทีม: {advisorCount} ท่าน
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="font-medium">พ.ศ. {item.awardYear}</div>
                      <div className="text-xs text-muted-foreground">
                        {AWARD_LEVEL_LABELS[item.awardLevel]}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        type="button"
                        onClick={() => handleToggleFlag(item, 'isFeatured')}
                        className={`p-1.5 rounded-sm border transition-colors ${
                          item.isFeatured
                            ? 'bg-amber-50 border-amber-300 text-amber-600'
                            : 'border-border text-muted-foreground hover:text-foreground'
                        }`}
                        title="ปักหมุดหน้าแรก"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            item.isFeatured ? 'fill-amber-500' : ''
                          }`}
                        />
                      </button>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        type="button"
                        onClick={() => handleToggleFlag(item, 'isPublished')}
                        className={`px-2.5 py-1 text-xs font-medium rounded-sm border ${
                          item.isPublished
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                            : 'bg-muted border-border text-muted-foreground'
                        }`}
                      >
                        {item.isPublished ? 'เผยแพร่' : 'ซ่อน'}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <Button
                          variant="outline"
                          size="sm"
                          className="rounded-sm"
                          onClick={() => openEditModal(item)}
                        >
                          <Pencil className="w-3.5 h-3.5 mr-1" />
                          แก้ไข
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          className="rounded-sm"
                          onClick={() => setDeleteTarget(item)}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Create / Edit Modal */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="rounded-sm sm:max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingId ? 'แก้ไขข้อมูลรางวัล / ผลงานดีเด่น' : 'เพิ่มรางวัล / ผลงานดีเด่น'}
            </DialogTitle>
            <DialogDescription>
              กรอกรายละเอียดรางวัล สามารถเพิ่มผู้ได้รับรางวัลหลายคนและอาจารย์ที่ปรึกษาได้
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Core fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2 space-y-1.5">
                <Label htmlFor="award-title">ชื่อรางวัล / ชื่อผลงาน *</Label>
                <Input
                  id="award-title"
                  className="rounded-sm"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="เช่น รางวัลชนะเลิศนวัตกรรมสังคมระดับชาติ..."
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="award-category">หมวดหมู่ *</Label>
                <select
                  id="award-category"
                  className="w-full h-9 rounded-sm border border-input bg-background px-3 text-sm"
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value as AwardCategory,
                    })
                  }
                >
                  <option value="WORK">{AWARD_CATEGORY_LABELS.WORK}</option>
                  <option value="STAFF">{AWARD_CATEGORY_LABELS.STAFF}</option>
                  <option value="STUDENT">{AWARD_CATEGORY_LABELS.STUDENT}</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="award-level">ระดับรางวัล *</Label>
                <select
                  id="award-level"
                  className="w-full h-9 rounded-sm border border-input bg-background px-3 text-sm"
                  value={form.awardLevel}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      awardLevel: e.target.value as AwardLevel,
                    })
                  }
                >
                  {Object.entries(AWARD_LEVEL_LABELS).map(([k, label]) => (
                    <option key={k} value={k}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="award-year">ปี พ.ศ. *</Label>
                <Input
                  id="award-year"
                  type="number"
                  min={2400}
                  max={2700}
                  className="rounded-sm"
                  value={form.awardYear}
                  onChange={(e) =>
                    setForm({ ...form, awardYear: Number(e.target.value) })
                  }
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="award-date">วันที่ได้รับรางวัล</Label>
                <Input
                  id="award-date"
                  type="date"
                  className="rounded-sm"
                  value={form.awardDate}
                  onChange={(e) =>
                    setForm({ ...form, awardDate: e.target.value })
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="award-org">หน่วยงานที่มอบรางวัล</Label>
                <Input
                  id="award-org"
                  className="rounded-sm"
                  value={form.issuingOrganization}
                  onChange={(e) =>
                    setForm({ ...form, issuingOrganization: e.target.value })
                  }
                  placeholder="เช่น กระทรวง อว. / มหาวิทยาลัยราชภัฏเชียงราย"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="award-dept">สาขาวิชา / สังกัด</Label>
                <select
                  id="award-dept"
                  className="w-full h-9 rounded-sm border border-input bg-background px-3 text-sm"
                  value={form.departmentId}
                  onChange={(e) =>
                    setForm({ ...form, departmentId: e.target.value })
                  }
                >
                  <option value="">-- ไม่ระบุ / ระดับคณะ --</option>
                  {departments.map((d) => (
                    <option key={d.id} value={String(d.id)}>
                      {d.nameTh}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Recipients (Multi) */}
            <div className="border border-border rounded-sm p-4 space-y-3 bg-muted/20">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-semibold flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-primary" />
                  ผู้ได้รับรางวัล / เจ้าของผลงาน * (เพิ่มได้หลายคน)
                </Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-sm"
                  onClick={() => addDraftRow('recipients')}
                >
                  <UserPlus className="w-3.5 h-3.5 mr-1" />
                  เพิ่มผู้รับรางวัล
                </Button>
              </div>

              <div className="space-y-2">
                {form.recipients.map((rec, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center bg-card p-2.5 border border-border rounded-sm"
                  >
                    <select
                      className="sm:col-span-3 h-9 rounded-sm border border-input bg-background px-2 text-xs"
                      value={rec.mode}
                      onChange={(e) =>
                        updateDraftList('recipients', idx, {
                          mode: e.target.value as 'staff' | 'manual',
                          staffId: '',
                          recipientName: '',
                        })
                      }
                    >
                      <option value="manual">กรอกชื่อเอง (นักศึกษา/อื่นๆ)</option>
                      <option value="staff">เลือกจากบุคลากร</option>
                    </select>

                    {rec.mode === 'staff' ? (
                      <select
                        className="sm:col-span-5 h-9 rounded-sm border border-input bg-background px-2 text-sm"
                        value={rec.staffId}
                        onChange={(e) =>
                          updateDraftList('recipients', idx, {
                            staffId: e.target.value,
                          })
                        }
                      >
                        <option value="">-- เลือกบุคลากร --</option>
                        {staffOptions.map((s) => (
                          <option key={s.id} value={s.id}>
                            {formatStaffLabel(s)}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <Input
                        className="sm:col-span-5 rounded-sm"
                        placeholder="ชื่อ-นามสกุล ผู้ได้รับรางวัล"
                        value={rec.recipientName}
                        onChange={(e) =>
                          updateDraftList('recipients', idx, {
                            recipientName: e.target.value,
                          })
                        }
                      />
                    )}

                    <Input
                      className="sm:col-span-3 rounded-sm"
                      placeholder="บทบาท (เช่น หัวหน้าทีม)"
                      value={rec.role}
                      onChange={(e) =>
                        updateDraftList('recipients', idx, {
                          role: e.target.value,
                        })
                      }
                    />

                    <div className="sm:col-span-1 flex justify-end">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={form.recipients.length <= 1}
                        onClick={() => removeDraftRow('recipients', idx)}
                      >
                        <X className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Advisors / Coaches (Optional) */}
            <div className="border border-border rounded-sm p-4 space-y-3 bg-muted/10">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-semibold flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-secondary" />
                  อาจารย์ที่ปรึกษา / อาจารย์ผู้คุมทีม (ไม่บังคับ)
                </Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-sm"
                  onClick={() => addDraftRow('advisors')}
                >
                  <UserPlus className="w-3.5 h-3.5 mr-1" />
                  เพิ่มอาจารย์ที่ปรึกษา
                </Button>
              </div>

              {form.advisors.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  ยังไม่ได้ระบุอาจารย์ที่ปรึกษา (เหมาะสำหรับรางวัลนักศึกษาดีเด่นหรือผลงานทีมนักศึกษา)
                </p>
              ) : (
                <div className="space-y-2">
                  {form.advisors.map((adv, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center bg-card p-2.5 border border-border rounded-sm"
                    >
                      <select
                        className="sm:col-span-3 h-9 rounded-sm border border-input bg-background px-2 text-xs"
                        value={adv.mode}
                        onChange={(e) =>
                          updateDraftList('advisors', idx, {
                            mode: e.target.value as 'staff' | 'manual',
                            staffId: '',
                            recipientName: '',
                          })
                        }
                      >
                        <option value="staff">เลือกจากบุคลากร</option>
                        <option value="manual">กรอกชื่อเอง (ภายนอก)</option>
                      </select>

                      {adv.mode === 'staff' ? (
                        <select
                          className="sm:col-span-5 h-9 rounded-sm border border-input bg-background px-2 text-sm"
                          value={adv.staffId}
                          onChange={(e) =>
                            updateDraftList('advisors', idx, {
                              staffId: e.target.value,
                            })
                          }
                        >
                          <option value="">-- เลือกอาจารย์ --</option>
                          {staffOptions.map((s) => (
                            <option key={s.id} value={s.id}>
                              {formatStaffLabel(s)}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <Input
                          className="sm:col-span-5 rounded-sm"
                          placeholder="ชื่อ-นามสกุล อาจารย์"
                          value={adv.recipientName}
                          onChange={(e) =>
                            updateDraftList('advisors', idx, {
                              recipientName: e.target.value,
                            })
                          }
                        />
                      )}

                      <Input
                        className="sm:col-span-3 rounded-sm"
                        placeholder="บทบาท (เช่น อาจารย์ที่ปรึกษา)"
                        value={adv.role}
                        onChange={(e) =>
                          updateDraftList('advisors', idx, {
                            role: e.target.value,
                          })
                        }
                      />

                      <div className="sm:col-span-1 flex justify-end">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeDraftRow('advisors', idx)}
                        >
                          <X className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <Label htmlFor="award-desc">รายละเอียด / บทคัดย่อผลงาน</Label>
              <Textarea
                id="award-desc"
                rows={4}
                className="rounded-sm"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="อธิบายรายละเอียดของรางวัล ความสำคัญ หรือสรุปผลงาน..."
              />
            </div>

            {/* Media & Attachments */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Cover Image */}
              <div className="space-y-2">
                <Label>รูปภาพปก (Cover Image)</Label>
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-border rounded-sm cursor-pointer hover:bg-muted">
                    {uploadingCover ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" />
                    )}
                    <span>อัปโหลดรูปปก</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploadingCover}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleUploadImage(file, 'cover');
                        e.target.value = '';
                      }}
                    />
                  </label>
                  {form.coverImage && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setForm({ ...form, coverImage: '' })}
                    >
                      ลบรูป
                    </Button>
                  )}
                </div>
                {form.coverImage && (
                  <img
                    src={getAssetUrl(form.coverImage)}
                    alt="Cover preview"
                    className="w-full h-36 object-cover rounded-sm border border-border"
                  />
                )}
              </div>

              {/* Attachment & External URL */}
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label>เอกสารแนบ / เกียรติบัตร (PDF/รูปภาพ)</Label>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-border rounded-sm cursor-pointer hover:bg-muted">
                      {uploadingAttachment ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <FileText className="w-3.5 h-3.5" />
                      )}
                      <span>อัปโหลดเอกสาร</span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,image/*"
                        className="hidden"
                        disabled={uploadingAttachment}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleUploadAttachment(file);
                          e.target.value = '';
                        }}
                      />
                    </label>
                    {form.attachmentUrl && (
                      <>
                        <a
                          href={getAssetUrl(form.attachmentUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-primary underline flex items-center gap-1"
                        >
                          เปิดไฟล์ <ExternalLink className="w-3 h-3" />
                        </a>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setForm({ ...form, attachmentUrl: '' })
                          }
                        >
                          ลบ
                        </Button>
                      </>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="award-url">ลิงก์ข่าว / อ้างอิงภายนอก</Label>
                  <Input
                    id="award-url"
                    className="rounded-sm"
                    value={form.externalUrl}
                    onChange={(e) =>
                      setForm({ ...form, externalUrl: e.target.value })
                    }
                    placeholder="https://..."
                  />
                </div>
              </div>
            </div>

            {/* Gallery Images */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>แกลเลอรีภาพเพิ่มเติม</Label>
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-border rounded-sm cursor-pointer hover:bg-muted">
                  {uploadingGallery ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <ImagePlus className="w-3.5 h-3.5" />
                  )}
                  <span>เพิ่มภาพในแกลเลอรี</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    disabled={uploadingGallery}
                    onChange={async (e) => {
                      const files = Array.from(e.target.files || []);
                      for (const file of files) {
                        await handleUploadImage(file, 'gallery');
                      }
                      e.target.value = '';
                    }}
                  />
                </label>
              </div>
              {form.galleryImages.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {form.galleryImages.map((img, i) => (
                    <div key={i} className="relative group">
                      <img
                        src={getAssetUrl(img)}
                        alt={`Gallery ${i + 1}`}
                        className="w-full h-20 object-cover rounded-sm border border-border"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            galleryImages: prev.galleryImages.filter(
                              (_, idx) => idx !== i,
                            ),
                          }))
                        }
                        className="absolute top-1 right-1 bg-black/70 text-white rounded-sm p-0.5 opacity-90 hover:opacity-100"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Flags */}
            <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-border">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(e) =>
                    setForm({ ...form, isPublished: e.target.checked })
                  }
                />
                <span>เผยแพร่บนหน้าเว็บไซต์</span>
              </label>

              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) =>
                    setForm({ ...form, isFeatured: e.target.checked })
                  }
                />
                <span>ปักหมุดไฮไลท์หน้าแรก</span>
              </label>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                className="rounded-sm"
                onClick={() => setDialogOpen(false)}
              >
                ยกเลิก
              </Button>
              <Button
                type="submit"
                className="rounded-sm bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={submitting}
              >
                {submitting && (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                )}
                {editingId ? 'บันทึกการแก้ไข' : 'เพิ่มข้อมูล'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <DialogContent className="rounded-sm sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>ยืนยันการลบข้อมูล?</DialogTitle>
            <DialogDescription>
              คุณต้องการลบ &quot;{deleteTarget?.title}&quot; ใช่หรือไม่
              การดำเนินการนี้ไม่สามารถย้อนกลับได้
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              variant="outline"
              className="rounded-sm"
              onClick={() => setDeleteTarget(null)}
              disabled={deleting}
            >
              ยกเลิก
            </Button>
            <Button
              variant="destructive"
              className="rounded-sm"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              ยืนยันการลบ
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
