'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
    GraduationCap,
    BookOpen,
    Upload,
    Plus,
    Trash2,
    Save,
    Loader2,
    RefreshCw,
    Lock,
    UserCheck,
    Link as LinkIcon,
} from 'lucide-react';
import { toast } from 'sonner';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

interface EducationItem {
    level: 'BACHELOR' | 'MASTER' | 'DOCTORAL';
    detail: string;
}

interface MyStaffProfile {
    id: string;
    prefixTh: string | null;
    firstNameTh: string;
    lastNameTh: string;
    prefixEn: string | null;
    firstNameEn: string | null;
    lastNameEn: string | null;
    staffType: 'ACADEMIC' | 'SUPPORT';
    academicPosition: string | null;
    adminPosition: string | null;
    department: string | null;
    contactEmail: string | null;
    isExecutive: boolean;
    imageUrl: string | null;
    education: EducationItem[] | null;
    expertise: string[] | null;
    shortBios: string[] | null;
    bio: string | null;
    googleScholarUrl: string | null;
    orcidId: string | null;
    scopusAuthorId: string | null;
    openalexAuthorId: string | null;
    openalexSyncedAt: string | null;
}

const EDU_LEVEL_LABELS: Record<EducationItem['level'], string> = {
    BACHELOR: 'ปริญญาตรี',
    MASTER: 'ปริญญาโท',
    DOCTORAL: 'ปริญญาเอก',
};

export function StaffSelfProfileCard() {
    const [staff, setStaff] = useState<MyStaffProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [syncingOpenAlex, setSyncingOpenAlex] = useState(false);

    const [imageUrl, setImageUrl] = useState('');
    const [contactEmail, setContactEmail] = useState('');
    const [bio, setBio] = useState('');
    const [education, setEducation] = useState<EducationItem[]>([]);
    const [expertise, setExpertise] = useState<string[]>([]);
    const [newExpertise, setNewExpertise] = useState('');
    const [shortBios, setShortBios] = useState<string[]>([]);
    const [newShortBio, setNewShortBio] = useState('');
    const [googleScholarUrl, setGoogleScholarUrl] = useState('');
    const [orcidId, setOrcidId] = useState('');
    const [scopusAuthorId, setScopusAuthorId] = useState('');
    const [openalexAuthorId, setOpenalexAuthorId] = useState('');

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';

    const hydrateForm = (data: MyStaffProfile) => {
        setStaff(data);
        setImageUrl(data.imageUrl || '');
        setContactEmail(data.contactEmail || '');
        setBio(data.bio || '');
        setEducation(Array.isArray(data.education) ? data.education : []);
        setExpertise(Array.isArray(data.expertise) ? data.expertise : []);
        setShortBios(Array.isArray(data.shortBios) ? data.shortBios : []);
        setGoogleScholarUrl(data.googleScholarUrl || '');
        setOrcidId(data.orcidId || '');
        setScopusAuthorId(data.scopusAuthorId || '');
        setOpenalexAuthorId(data.openalexAuthorId || '');
    };

    useEffect(() => {
        let cancelled = false;
        const load = async () => {
            try {
                const res = await fetch(`${apiUrl}/api/staff/me`, {
                    credentials: 'include',
                });
                if (!res.ok) return;
                const text = await res.text();
                if (!text) return;
                const data = JSON.parse(text);
                if (!cancelled && data && data.id) {
                    hydrateForm(data);
                }
            } catch {
                // Ignore if no linked staff profile
            } finally {
                if (!cancelled) setLoading(false);
            }
        };
        load();
        return () => {
            cancelled = true;
        };
    }, [apiUrl]);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('file', file);
            const res = await fetch(`${apiUrl}/api/upload/staff/me`, {
                method: 'POST',
                credentials: 'include',
                body: formData,
            });
            if (!res.ok) {
                throw new Error('อัปโหลดรูปภาพไม่สำเร็จ');
            }
            const data = await res.json();
            if (data?.url) {
                setImageUrl(data.url);
                toast.success('อัปโหลดรูปโปรไฟล์เรียบร้อยแล้ว (กดบันทึกเพื่อยืนยัน)');
            }
        } catch (err) {
            toast.error(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการอัปโหลด');
        } finally {
            setUploading(false);
            e.target.value = '';
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const payload = {
                imageUrl: imageUrl.trim(),
                ...(contactEmail.trim() ? { contactEmail: contactEmail.trim() } : {}),
                bio: bio.trim(),
                education: education.filter((ed) => ed.detail.trim().length > 0),
                expertise: expertise.map((x) => x.trim()).filter(Boolean),
                shortBios: shortBios.map((x) => x.trim()).filter(Boolean),
                googleScholarUrl: googleScholarUrl.trim(),
                orcidId: orcidId.trim(),
                scopusAuthorId: scopusAuthorId.trim(),
                openalexAuthorId: openalexAuthorId.trim(),
            };

            const res = await fetch(`${apiUrl}/api/staff/me`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                const errJson = await res.json().catch(() => null);
                throw new Error(errJson?.message || 'ไม่สามารถบันทึกข้อมูลบุคลากรได้');
            }

            toast.success('บันทึกข้อมูลบุคลากรของฉันเรียบร้อยแล้ว');
        } catch (err) {
            toast.error(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการบันทึก');
        } finally {
            setSaving(false);
        }
    };

    const handleSyncOpenAlex = async () => {
        setSyncingOpenAlex(true);
        try {
            const res = await fetch(`${apiUrl}/api/staff/me/sync-openalex`, {
                method: 'POST',
                credentials: 'include',
            });
            if (!res.ok) {
                const errJson = await res.json().catch(() => null);
                throw new Error(errJson?.message || 'ซิงค์ข้อมูล OpenAlex ไม่สำเร็จ');
            }
            toast.success('ซิงค์ผลงานวิชาการจาก OpenAlex เรียบร้อยแล้ว');
        } catch (err) {
            toast.error(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการซิงค์ OpenAlex');
        } finally {
            setSyncingOpenAlex(false);
        }
    };

    if (loading) {
        return <Skeleton className="h-64 w-full rounded-sm" />;
    }

    if (!staff) {
        return (
            <Card className="rounded-sm border-dashed">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                        <UserCheck className="h-5 w-5 text-muted-foreground" />
                        ข้อมูลบุคลากรของฉัน (Staff Self-Service)
                    </CardTitle>
                    <CardDescription>
                        บัญชีนี้ยังไม่ได้เชื่อมโยงกับข้อมูลบุคลากรในทำเนียบคณะสังคมศาสตร์
                        หากคุณเป็นบุคลากรของคณะ กรุณาแจ้งผู้ดูแลระบบเพื่อเชื่อมโยงบัญชีหรือระบุอีเมลติดต่อ `@crru.ac.th` ให้ตรงกับบัญชีนี้
                    </CardDescription>
                </CardHeader>
            </Card>
        );
    }

    const fullNameTh = [staff.prefixTh, staff.firstNameTh, staff.lastNameTh]
        .filter(Boolean)
        .join(' ');
    const resolvedImg = imageUrl
        ? imageUrl.startsWith('/')
            ? `${apiUrl}${imageUrl}`
            : imageUrl
        : null;

    return (
        <Card className="rounded-sm">
            <CardHeader>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <GraduationCap className="h-5 w-5 text-primary" />
                            ข้อมูลบุคลากรของฉัน (Staff Profile)
                        </CardTitle>
                        <CardDescription>
                            คุณสามารถแก้ไขประวัติการศึกษา ความเชี่ยวชาญ รูปโปรไฟล์ และรหัสนักวิจัยของตนเองได้โดยตรง
                        </CardDescription>
                    </div>
                    {openalexAuthorId && (
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="rounded-sm gap-2"
                            onClick={handleSyncOpenAlex}
                            disabled={syncingOpenAlex}
                        >
                            {syncingOpenAlex ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <RefreshCw className="h-4 w-4" />
                            )}
                            ซิงค์ผลงาน OpenAlex
                        </Button>
                    )}
                </div>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSave} className="space-y-6">
                    {/* Locked Admin-Controlled Summary */}
                    <div className="rounded-sm border border-border bg-muted/30 p-4 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                            <Lock className="h-3.5 w-3.5" />
                            ข้อมูลโครงสร้างที่ผู้ดูแลระบบ (Admin) เป็นผู้กำหนด
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-sm">
                            <div>
                                <span className="text-xs text-muted-foreground block">ชื่อ-นามสกุล</span>
                                <span className="font-medium">{fullNameTh}</span>
                            </div>
                            <div>
                                <span className="text-xs text-muted-foreground block">สังกัด / สาขาวิชา</span>
                                <span className="font-medium">{staff.department || '-'}</span>
                            </div>
                            <div>
                                <span className="text-xs text-muted-foreground block">ตำแหน่งทางวิชาการ</span>
                                <span className="font-medium">{staff.academicPosition || '-'}</span>
                            </div>
                            <div>
                                <span className="text-xs text-muted-foreground block">ตำแหน่งบริหาร</span>
                                <span className="font-medium">{staff.adminPosition || '-'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Profile Photo */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-sm border bg-muted flex items-center justify-center">
                            {resolvedImg ? (
                                <Image
                                    src={resolvedImg}
                                    alt={fullNameTh}
                                    fill
                                    unoptimized
                                    className="object-cover"
                                />
                            ) : (
                                <span className="text-xs text-muted-foreground">ไม่มีรูป</span>
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label>รูปโปรไฟล์หน้าเว็บไซต์</Label>
                            <div className="flex items-center gap-2">
                                <label className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-input bg-background px-3 py-2 text-sm font-medium hover:bg-accent">
                                    {uploading ? (
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                    ) : (
                                        <Upload className="h-4 w-4" />
                                    )}
                                    {uploading ? 'กำลังอัปโหลด...' : 'เปลี่ยนรูปโปรไฟล์'}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleImageUpload}
                                        disabled={uploading}
                                    />
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Contact Email */}
                    <div className="space-y-1.5">
                        <Label htmlFor="my-contact-email" className="text-sm font-semibold">
                            อีเมลติดต่อสาธารณะ (Contact Email)
                        </Label>
                        <Input
                            id="my-contact-email"
                            type="email"
                            className="rounded-sm max-w-md"
                            placeholder="name@crru.ac.th"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                        />
                        <p className="text-xs text-muted-foreground">
                            แสดงในหน้าโปรไฟล์บุคลากรและใช้รับคำขอประวัติวิทยากร (ไม่เปลี่ยนอีเมลที่ใช้ Login Google)
                        </p>
                    </div>

                    {/* Education */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <Label className="text-sm font-semibold">วุฒิการศึกษา</Label>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="rounded-sm gap-1"
                                onClick={() =>
                                    setEducation([...education, { level: 'DOCTORAL', detail: '' }])
                                }
                            >
                                <Plus className="h-3.5 w-3.5" />
                                เพิ่มวุฒิ
                            </Button>
                        </div>
                        <div className="space-y-2">
                            {education.map((edu, idx) => (
                                <div key={idx} className="flex flex-col sm:flex-row gap-2">
                                    <select
                                        className="h-10 rounded-sm border border-input bg-background px-3 text-sm sm:w-36"
                                        value={edu.level}
                                        onChange={(e) => {
                                            const next = [...education];
                                            next[idx] = {
                                                ...next[idx],
                                                level: e.target.value as EducationItem['level'],
                                            };
                                            setEducation(next);
                                        }}
                                    >
                                        {Object.entries(EDU_LEVEL_LABELS).map(([k, label]) => (
                                            <option key={k} value={k}>
                                                {label}
                                            </option>
                                        ))}
                                    </select>
                                    <Input
                                        className="rounded-sm flex-1"
                                        placeholder="เช่น ปร.ด. (สังคมวิทยา) มหาวิทยาลัยเชียงใหม่"
                                        value={edu.detail}
                                        onChange={(e) => {
                                            const next = [...education];
                                            next[idx] = { ...next[idx], detail: e.target.value };
                                            setEducation(next);
                                        }}
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="rounded-sm text-destructive hover:text-destructive"
                                        onClick={() =>
                                            setEducation(education.filter((_, i) => i !== idx))
                                        }
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Expertise */}
                    <div className="space-y-2">
                        <Label className="text-sm font-semibold">ความเชี่ยวชาญ / สาขาที่สนใจ</Label>
                        <div className="flex gap-2">
                            <Input
                                className="rounded-sm"
                                placeholder="พิมพ์ความเชี่ยวชาญแล้วกดเพิ่ม..."
                                value={newExpertise}
                                onChange={(e) => setNewExpertise(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        const val = newExpertise.trim();
                                        if (val && !expertise.includes(val)) {
                                            setExpertise([...expertise, val]);
                                            setNewExpertise('');
                                        }
                                    }
                                }}
                            />
                            <Button
                                type="button"
                                variant="outline"
                                className="rounded-sm shrink-0"
                                onClick={() => {
                                    const val = newExpertise.trim();
                                    if (val && !expertise.includes(val)) {
                                        setExpertise([...expertise, val]);
                                        setNewExpertise('');
                                    }
                                }}
                            >
                                เพิ่ม
                            </Button>
                        </div>
                        {expertise.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                                {expertise.map((item, idx) => (
                                    <Badge
                                        key={idx}
                                        variant="secondary"
                                        className="rounded-sm gap-1.5 pr-1"
                                    >
                                        {item}
                                        <button
                                            type="button"
                                            className="rounded-sm p-0.5 hover:bg-muted-foreground/20"
                                            onClick={() =>
                                                setExpertise(expertise.filter((_, i) => i !== idx))
                                            }
                                        >
                                            <Trash2 className="h-3 w-3" />
                                        </button>
                                    </Badge>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Bio & Short Bios */}
                    <div className="space-y-2">
                        <Label htmlFor="my-staff-bio" className="text-sm font-semibold">
                            ประวัติโดยย่อ (Bio)
                        </Label>
                        <Textarea
                            id="my-staff-bio"
                            className="rounded-sm min-h-[100px]"
                            placeholder="แนะนำประวัติการทำงาน ผลงานเด่น หรือความสนใจทางวิชาการ..."
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label className="text-sm font-semibold flex items-center gap-1.5">
                            <BookOpen className="h-4 w-4" />
                            ข้อมูลสำหรับประวัติวิทยากร (Short Bios)
                        </Label>
                        <div className="flex gap-2">
                            <Input
                                className="rounded-sm"
                                placeholder="เพิ่มประเด็นประวัติวิทยากร..."
                                value={newShortBio}
                                onChange={(e) => setNewShortBio(e.target.value)}
                            />
                            <Button
                                type="button"
                                variant="outline"
                                className="rounded-sm shrink-0"
                                onClick={() => {
                                    const val = newShortBio.trim();
                                    if (val) {
                                        setShortBios([...shortBios, val]);
                                        setNewShortBio('');
                                    }
                                }}
                            >
                                เพิ่ม
                            </Button>
                        </div>
                        {shortBios.length > 0 && (
                            <ul className="space-y-1.5 pt-1">
                                {shortBios.map((item, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-center justify-between gap-2 rounded-sm border px-3 py-1.5 text-sm"
                                    >
                                        <span>{item}</span>
                                        <button
                                            type="button"
                                            className="text-destructive hover:opacity-80"
                                            onClick={() =>
                                                setShortBios(shortBios.filter((_, i) => i !== idx))
                                            }
                                        >
                                            <Trash2 className="h-3.5 w-3.5" />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Researcher IDs */}
                    <div className="space-y-3 border-t pt-4">
                        <Label className="text-sm font-semibold flex items-center gap-1.5">
                            <LinkIcon className="h-4 w-4" />
                            ฐานข้อมูลนักวิจัยและผลงานวิชาการ
                        </Label>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="scholar-url" className="text-xs">Google Scholar URL</Label>
                                <Input
                                    id="scholar-url"
                                    className="rounded-sm"
                                    placeholder="https://scholar.google.com/citations?user=..."
                                    value={googleScholarUrl}
                                    onChange={(e) => setGoogleScholarUrl(e.target.value)}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="orcid-id" className="text-xs">ORCID iD</Label>
                                <Input
                                    id="orcid-id"
                                    className="rounded-sm"
                                    placeholder="0000-0000-0000-0000"
                                    value={orcidId}
                                    onChange={(e) => setOrcidId(e.target.value)}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="scopus-id" className="text-xs">Scopus Author ID</Label>
                                <Input
                                    id="scopus-id"
                                    className="rounded-sm"
                                    placeholder="เช่น 57200000000"
                                    value={scopusAuthorId}
                                    onChange={(e) => setScopusAuthorId(e.target.value)}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="openalex-id" className="text-xs">OpenAlex Author ID</Label>
                                <Input
                                    id="openalex-id"
                                    className="rounded-sm"
                                    placeholder="เช่น A5000000000"
                                    value={openalexAuthorId}
                                    onChange={(e) => setOpenalexAuthorId(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end border-t pt-4">
                        <Button type="submit" className="rounded-sm gap-2" disabled={saving}>
                            {saving ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Save className="h-4 w-4" />
                            )}
                            {saving ? 'กำลังบันทึก...' : 'บันทึกข้อมูลบุคลากร'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
