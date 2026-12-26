import type { SpiritPet } from './types';

export const STARTER_PET_ID = 'silver-wolf';

export const SPIRIT_PETS: readonly SpiritPet[] = [
  {
    id: 'silver-wolf',
    name: 'Sói Xám Bạc',
    subtitle: 'Người bạn đồng hành',
    emoji: '🐺',
    personality: 'Điềm tĩnh, tò mò và ấm áp',
    introduction: 'Thích đi dạo, tìm những món đồ thú vị và ngồi bên bạn ngắm nắng.',
    availability: 'starter',
    interactions: [
      {
        id: 'gentle-pat',
        label: 'Vuốt ve',
        responses: [
          'Sói Xám Bạc khẽ nghiêng đầu, rồi tựa nhẹ vào bàn tay bạn. 🐾',
          'Một tiếng “ư ử” rất nhỏ vang lên. Có vẻ bạn vừa tìm đúng chỗ ngứa!',
          'Sói nhắm mắt tận hưởng một khoảnh khắc thật yên bình.',
        ],
      },
      {
        id: 'play-ball',
        label: 'Chơi bóng',
        responses: [
          'Sói chạy theo quả bóng, nhặt lên rồi hí hửng mang về!',
          'Quả bóng lăn qua bãi cỏ. Sói đuổi theo với chiếc đuôi vẫy vui vẻ.',
          'Sói đặt quả bóng ngay dưới chân bạn, như muốn chơi thêm một lượt.',
        ],
      },
      {
        id: 'say-hello',
        label: 'Gọi bạn',
        responses: [
          'Sói quay lại, đôi tai dựng lên. “Mình đây!”',
          'Sói bước đến cạnh bạn và cùng nhìn về phía khu vườn.',
          'Một cái nghiêng đầu ngộ nghĩnh thay cho lời chào.',
        ],
      },
    ],
  },
  {
    id: 'cloud-fox',
    name: 'Cáo Mây',
    subtitle: 'Cô bạn tinh nghịch',
    emoji: '🦊',
    personality: 'Nhanh nhẹn, hiếu kỳ và thích đom đóm',
    introduction: 'Cáo Mây thích trốn tìm, đuổi những chiếc lá và khám phá góc vườn.',
    availability: 'planned',
    interactions: [],
  },
  {
    id: 'bamboo-panda',
    name: 'Gấu Trúc Bông',
    subtitle: 'Người bạn thong thả',
    emoji: '🐼',
    personality: 'Hiền lành, hài hước và thích nghỉ ngơi',
    introduction: 'Gấu Trúc Bông luôn tìm được một chiếc gối êm hoặc một chỗ nắng đẹp.',
    availability: 'planned',
    interactions: [],
  },
  {
    id: 'flower-rabbit',
    name: 'Thỏ Hoa',
    subtitle: 'Bạn nhỏ dịu dàng',
    emoji: '🐰',
    personality: 'Nhẹ nhàng, nhút nhát và yêu hoa',
    introduction: 'Thỏ Hoa thích nhảy qua những vòng hoa và ngửi hương cỏ mới.',
    availability: 'planned',
    interactions: [],
  },
  {
    id: 'stream-otter',
    name: 'Rái Cá Suối',
    subtitle: 'Bạn chơi dưới nước',
    emoji: '🦦',
    personality: 'Năng động, tinh nghịch và thích sỏi tròn',
    introduction: 'Rái Cá Suối thích trượt nước và chuyền những viên sỏi xinh xắn.',
    availability: 'planned',
    interactions: [],
  },
] as const;

export function getPetById(petId: string): SpiritPet {
  return SPIRIT_PETS.find((pet) => pet.id === petId) ?? SPIRIT_PETS[0]!;
}

export function getStarterPetIds(): string[] {
  return SPIRIT_PETS
    .filter((pet) => pet.availability === 'starter')
    .map((pet) => pet.id);
}
