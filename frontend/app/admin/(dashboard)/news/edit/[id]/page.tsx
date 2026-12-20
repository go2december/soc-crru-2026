'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import NewsForm from '../../NewsForm';
import { FacultyNewsItem } from '@/lib/faculty-news';

export default function EditNewsPage() {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [newsItem, setNewsItem] = useState<FacultyNewsItem | null>(null);

  const id = params.id as string;
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);

      try {
        const res = await fetch(`${apiUrl}/api/news/${id}`, {
          credentials: 'include',
        });

        if (!res.ok) {
          alert('ไม่พบข้อมูลข่าวสาร');
          router.push('/admin/news');
          return;
        }

        const data = await res.json();
        setNewsItem(data);
      } catch (error) {
        console.error(error);
        alert('เกิดข้อผิดพลาดในการโหลดข้อมูลข่าว');
        router.push('/admin/news');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchNews();
    }
  }, [apiUrl, id, router]);

  const handleSubmit = async (formData: {
    title: string;
    content: string;
    category: 'NEWS' | 'EVENT' | 'ANNOUNCE' | 'JOB';
    thumbnailUrl: string;
    mediaUrls: string[];
    attachments: { originalName: string; fileUrl: string; mimeType?: string; size?: number }[];
    isPublished: boolean;
  }) => {
    setSubmitting(true);

    try {
      const res = await fetch(`${apiUrl}/api/news/${id}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push('/admin/news');
      } else {
        const errorData = await res.json().catch(() => null);
        const message = errorData?.message
          ? (Array.isArray(errorData.message) ? errorData.message.join('\n') : errorData.message)
          : 'เกิดข้อผิดพลาดในการแก้ไขข่าว';
        alert(message);
      }
    } catch (error) {
      console.error(error);
      alert('ไม่สามารถเชื่อมต่อกับระบบเพื่อแก้ไขข่าวได้');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
      </div>
    );
  }

  return <NewsForm mode="edit" initialData={newsItem} onSubmit={handleSubmit} submitting={submitting} />;
}
