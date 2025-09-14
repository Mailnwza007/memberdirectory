import { useState } from "react";
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

// Zod schema for validation
const memberSchema = z.object({
  title: z.string().min(1, 'กรุณาเลือกคำนำหน้า'),
  firstName: z.string().min(1, 'กรุณากรอกชื่อ'),
  lastName: z.string().min(1, 'กรุณากรอกนามสกุล'),
  image: z.string().url('กรุณากรอก URL รูปภาพที่ถูกต้อง').optional().or(z.literal('')),
  biography: z.string().min(10, 'ประวัติต้องมีความยาวอย่างน้อย 10 ตัวอักษร'),
  position: z.string().optional(),
  ministry: z.string().optional(),
  party: z.string().min(1, 'กรุณากรอกพรรคการเมือง')
});

type MemberForm = z.infer<typeof memberSchema>;
type Member = MemberForm & { id: number };

const initialMembers: Member[] = [
  {
    id: 1,
    title: 'นาย',
    firstName: 'อนุทิน',
    lastName: 'ชาญวีรกูล',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Anutin_Charnvirakul_in_September_2025_%28cropped%29.png/330px-Anutin_Charnvirakul_in_September_2025_%28cropped%29.png',
    biography: 'พ.ศ.2555 – ปัจจุบัน : หัวหน้าพรรคภูมิใจไทย 7 กันยายน 2568 – ปัจจุบัน : นายกรัฐมนตรีไทย คนที่ 32',
    position: 'นายกรัฐมนตรี',
    ministry: 'รัฐมนตรีว่าการกระทรวงมหาดไทย',
    party: 'พรรคภูมิใจไทย'
  },
  {
    id: 2,
    title: 'นาย',
    firstName: 'ทรงศักดิ์',
    lastName: 'ทองศรี',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Songsak_Thongsri.jpg/800px-Songsak_Thongsri.jpg',
    biography: 'อดีตรองหัวหน้าพรรคภูมิใจไทย อดีตรัฐมนตรีช่วยว่าการกระทรวงคมนาคม',
    position: 'รัฐมนตรีช่วยว่าการกระทรวงมหาดไทย',
    ministry: 'กระทรวงมหาดไทย',
    party: 'พรรคภูมิใจไทย'
  },
  {
    id: 3,
    title: 'นางสาว',
    firstName: 'ซาบีดา',
    lastName: 'ไทยเศรษฐ์',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/%E0%B8%8B%E0%B8%B2%E0%B8%9A%E0%B8%B5%E0%B8%94%E0%B8%B2_%E0%B9%84%E0%B8%97%E0%B8%A2%E0%B9%80%E0%B8%A8%E0%B8%A3%E0%B8%A9%E0%B8%90%E0%B9%8C.jpg',
    biography: 'อดีตรัฐมนตรีช่วยว่าการกระทรวงมหาดไทย',
    position: 'รัฐมนตรีว่าการกระทรวงวัฒนธรรม',
    ministry: 'กระทรวงวัฒนธรรม',
    party: 'พรรคภูมิใจไทย'
  },
  {
    id: 4,
    title: 'นาย',
    firstName: 'ไชยชนก',
    lastName: 'ชิดชอบ',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Chaichanok.jpg/330px-Chaichanok.jpg',
    biography: 'เลขาธิการพรรคภูมิใจไทย',
    position: 'รัฐมนตรีว่าการกระทรวงดิจิทัลฯ',
    ministry: 'การกระทรวงดิจิทัลฯ',
    party: 'พรรคภูมิใจไทย'
  },
  {
    id: 5,
    title: 'นาย',
    firstName: 'สุรศักดิ์',
    lastName: 'พันธ์เจริญวรกุล',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/fc/%E0%B8%AA%E0%B8%B8%E0%B8%A3%E0%B8%A8%E0%B8%B1%E0%B8%81%E0%B8%94%E0%B8%B4%E0%B9%8C_%E0%B8%9E%E0%B8%B1%E0%B8%99%E0%B8%98%E0%B9%8C%E0%B9%80%E0%B8%88%E0%B8%A3%E0%B8%B4%E0%B8%8D%E0%B8%A7%E0%B8%A3%E0%B8%81%E0%B8%B8%E0%B8%A5.jpg',
    biography: 'อดียรัฐมนตรีช่วยว่าการกระทรวงศึกษาธิการ',
    position: 'รัฐมนตรีว่าการกระทรวงอุดมศึกษา วิทยาศาสตร์ วิจัยและนวัตกรรม',
    ministry: 'กระทรวงอุดมศึกษา วิทยาศาสตร์ วิจัยและนวัตกรรม',
    party: 'พรรคภูมิใจไทย'
  },
  {
    id: 6,
    title: 'นางสาว',
    firstName: 'ศุภมาส',
    lastName: 'อิศรภักดี',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Supamas_Isarabhakdi_-_20231005.jpg',
    biography: 'อดียรัฐมนตรีช่วยว่าการกระทรวงศึกษาธิการ',
    position: 'รัฐมนตรีประจำสำนักนายกรัฐมนตรี',
    ministry: 'สำนักนายกรัฐมนตรี',
    party: 'พรรคภูมิใจไทย'
  }
];

const titleOptions = [
  { value: 'นาย', label: 'นาย' },
  { value: 'นาง', label: 'นาง' },
  { value: 'นางสาว', label: 'นางสาว' },
  { value: 'พันเอก', label: 'พันเอก' },
  { value: 'ดร.', label: 'ดร.' }
];

const MemberDirectory = () => {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<MemberForm>({
    resolver: zodResolver(memberSchema),
    defaultValues: {
      title: '',
      firstName: '',
      lastName: '',
      image: '',
      biography: '',
      position: '',
      ministry: '',
      party: ''
    }
  });

  const onSubmit = (data: MemberForm) => {
    if (editingId !== null) {
      // Edit existing member
      setMembers(members.map(member =>
        member.id === editingId ? { ...data, id: editingId } : member
      ));
      setEditingId(null);
    } else {
      // Add new member
      const newMember = { ...data, id: Date.now() };
      setMembers([...members, newMember]);
    }
    reset();
    setIsFormOpen(false);
  };

  const handleEdit = (member: Member) => {
    setEditingId(member.id);
    // Only set form values for fields in the schema, not 'id'
    const { id, ...formValues } = member;
    Object.entries(formValues).forEach(([key, value]) => {
      setValue(key as keyof MemberForm, value);
    });
    setIsFormOpen(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('คุณแน่ใจว่าต้องการลบรายชื่อนี้?')) {
      setMembers(members.filter(member => member.id !== id));
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    reset();
    setIsFormOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8" style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
      <div className="container mx-auto px-4 max-w-6xl">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">ทำเนียบรายชื่อสมาชิกสภาผู้แทนราษฎร</h1>
          <p className="text-gray-600">ระบบจัดการข้อมูลสมาชิกสภาผู้แทนราษฎรไทย</p>
        </header>

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-700">รายชื่อสมาชิก</h2>
          <button
            onClick={() => setIsFormOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition duration-200"
          >
            + เพิ่มสมาชิก
          </button>
        </div>

        {isFormOpen && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              {editingId ? 'แก้ไขข้อมูลสมาชิก' : 'เพิ่มสมาชิกใหม่'}
            </h3>
            <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">คำนำหน้า</label>
                  <select
                    {...register('title')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 bg-white"
                  >
                    <option value="">เลือกคำนำหน้า</option>
                    {titleOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อ</label>
                  <input
                    type="text"
                    {...register('firstName')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 bg-white"
                  />
                  {errors.firstName && <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">นามสกุล</label>
                  <input
                    type="text"
                    {...register('lastName')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 bg-white"
                  />
                  {errors.lastName && <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">URL รูปถ่าย</label>
                  <input
                    type="text"
                    {...register('image')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 bg-white"
                    placeholder="https://example.com/photo.jpg"
                  />
                  {errors.image && <p className="mt-1 text-sm text-red-600">{errors.image.message}</p>}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ประวัติการทำงาน/ผลงาน</label>
                  <textarea
                    {...register('biography')}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 bg-white"
                  />
                  {errors.biography && <p className="mt-1 text-sm text-red-600">{errors.biography.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ตำแหน่งรัฐมนตรี (ถ้ามี)</label>
                  <input
                    type="text"
                    {...register('position')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">กระทรวง (ถ้ามี)</label>
                  <input
                    type="text"
                    {...register('ministry')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">สังกัดพรรคการเมือง</label>
                  <input
                    type="text"
                    {...register('party')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 bg-white"
                  />
                  {errors.party && <p className="mt-1 text-sm text-red-600">{errors.party.message}</p>}
                </div>
              </div>

              <div className="md:col-span-2 flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="px-5 py-2 text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-lg transition duration-200"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition duration-200"
                >
                  {editingId ? 'อัปเดตข้อมูล' : 'เพิ่มสมาชิก'}
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {members.map(member => (
            <div key={member.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-200">
              <div className="p-6">
                <div className="flex items-start space-x-4">
                  <img
                    src={member.image || 'https://via.placeholder.com/150'}
                    alt={`${member.firstName} ${member.lastName}`}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      {member.title} {member.firstName} {member.lastName}
                    </h3>
                    <p className="text-blue-600 font-medium">{member.party}</p>
                    {member.position && (
                      <p className="text-gray-700 mt-1">
                        {member.position}
                        {member.ministry && `, ${member.ministry}`}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-gray-600 overflow-hidden" style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical'
                  }}>
                    {member.biography}
                  </p>
                </div>

                <div className="flex justify-end space-x-2 mt-6 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => handleEdit(member)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded-lg text-sm hover:bg-yellow-600 transition duration-200"
                  >
                    แก้ไข
                  </button>
                  <button
                    onClick={() => handleDelete(member.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition duration-200"
                  >
                    ลบ
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {members.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl shadow-md">
            <p className="text-gray-500 text-lg">ยังไม่มีข้อมูลสมาชิก</p>
            <button
              onClick={() => setIsFormOpen(true)}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition duration-200"
            >
              เพิ่มสมาชิกคนแรก
            </button>
          </div>
        )}
      </div>

      {/* เพิ่ม style สำหรับ line-clamp ถ้าจำเป็น */}
      <style>{`
        .line-clamp-3 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 3;
        }
      `}</style>
    </div>
  );
};

export default MemberDirectory;