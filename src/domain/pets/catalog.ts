import type { SpiritPet } from './types';

export const SPIRIT_PETS: readonly SpiritPet[] = [
  {
    id: 'silver-wolf',
    name: 'Sói Xám Bạc',
    subtitle: 'Người bạn điềm tĩnh',
    emoji: '🐺',
    motionStyle: 'calm',
    motionDescription: 'Bước chậm và mềm, khẽ nghiêng đầu; khi vui thì bật nhảy một nhịp rồi nhẹ nhàng đáp xuống.',
    idleGesture: 'wander',
    personality: 'Ấm áp, tò mò và đôi lúc vụng về.',
    magicalQuirk: 'Bộ lông bắt ánh trăng; mỗi bước chân để lại một đốm sáng bé xíu.',
    likes: ['Đi dạo dưới nắng', 'Nhặt lá', 'Quả bóng mềm'],
    idleBehaviors: [
      'Sói Xám Bạc đang ngắm một chiếc lá bay ngang.',
      'Sói cuộn tròn dưới nắng và khẽ ngáp.',
      'Sói nghiêng đầu, như vừa nghe thấy tiếng chim.',
      'Sói mang một chiếc lá đến, trông rất tự hào về “kho báu” của mình.',
    ],
    actions: [
      {
        id: 'gentle-pat',
        gesture: 'nuzzle',
        label: 'Vuốt ve',
        emoji: '🐾',
        responses: [
          'Sói khẽ nghiêng đầu rồi tựa nhẹ vào bàn tay bạn.',
          'Đôi mắt Sói lim dim. Hình như bạn vừa tìm đúng chỗ ngứa!',
          'Sói vẫy đuôi thật chậm, tận hưởng một khoảnh khắc yên bình.',
        ],
      },
      {
        id: 'play-ball',
        gesture: 'bound',
        label: 'Chơi bóng',
        emoji: '⚽',
        responses: [
          'Sói chạy theo quả bóng, nhặt lên rồi hí hửng mang về!',
          'Quả bóng lăn qua bãi cỏ. Sói đuổi theo, tai bay phần phật.',
          'Sói đặt quả bóng ngay dưới chân bạn. Chơi thêm một lượt nhé?',
        ],
      },
      {
        id: 'walk-together',
        gesture: 'wander',
        label: 'Đi dạo',
        emoji: '🌿',
        responses: [
          'Sói bước cạnh bạn, thỉnh thoảng dừng lại ngửi một bông hoa.',
          'Hai bạn đi qua bãi cỏ. Dấu chân Sói lấp lánh trong chốc lát.',
          'Sói đi chậm lại để cùng bạn ngắm những đám mây.',
        ],
      },
    ],
  },
  {
    id: 'cloud-fox',
    name: 'Cáo Mây',
    subtitle: 'Cô bạn tinh nghịch',
    emoji: '🦊',
    motionStyle: 'mischief',
    motionDescription: 'Nhún nhảy nhanh, lách sang hai bên, ló ra rồi trốn đi; đôi khi tan thành mây trong chớp mắt.',
    idleGesture: 'peek',
    personality: 'Nhanh nhẹn, hiếu kỳ và rất thích bày trò.',
    magicalQuirk: 'Có thể tan thành một cụm mây nhỏ, nhưng chiếc đuôi thường quên biến mất.',
    likes: ['Bong bóng', 'Trốn tìm', 'Đom đóm'],
    idleBehaviors: [
      'Cáo Mây đang nấp sau bụi hoa. Chiếc đuôi vẫn lộ ra ngoài.',
      'Cáo nhìn theo một quả bong bóng rồi quên mất mình đang trốn.',
      'Cáo cuộn mình thành đám mây bé xíu trên ngọn cỏ.',
      'Cáo Mây vừa nghĩ ra một trò nghịch mới. Có vẻ bạn nên để mắt tới bạn ấy!',
    ],
    actions: [
      {
        id: 'peekaboo',
        gesture: 'peek',
        label: 'Trốn tìm',
        emoji: '🙈',
        responses: [
          'Cáo biến thành mây, nhưng chiếc đuôi vẫn chỉ đúng chỗ trốn!',
          'Cáo ló đầu ra rồi lại biến mất. Trò này vui quá!',
          'Bạn tìm thấy Cáo ngay sau bông hoa to nhất. Cáo giả vờ ngạc nhiên.',
        ],
      },
      {
        id: 'bubbles',
        gesture: 'cloud-pop',
        label: 'Thổi bong bóng',
        emoji: '🫧',
        responses: [
          'Cáo đuổi theo bong bóng, chạm nhẹ rồi tan thành một đám mây lấp lánh.',
          'Một quả bong bóng mắc trên chóp mũi Cáo. Bạn ấy đứng im, mắt nhìn chéo.',
          'Cáo nhảy lên, bong bóng bay cao hơn và Cáo bật cười khúc khích.',
        ],
      },
      {
        id: 'chase-leaf',
        gesture: 'pounce',
        label: 'Đuổi chiếc lá',
        emoji: '🍃',
        responses: [
          'Cáo phóng theo chiếc lá, vòng một vòng rồi đáp xuống đúng đám cỏ mềm.',
          'Chiếc lá đổi hướng. Cáo cũng đổi hướng — rồi tự xoay vòng!',
          'Cáo bắt được chiếc lá và đội nó lên đầu như một chiếc mũ.',
        ],
      },
    ],
  },
  {
    id: 'little-nghe',
    name: 'Nghê Con',
    subtitle: 'Người gác cổng vui tính',
    emoji: '🦁',
    motionStyle: 'guardian',
    motionDescription: 'Đứng thẳng đầy tự hào, cúi chào thật lễ phép, bắt chước dáng người rồi ngồi xuống thư thái.',
    idleGesture: 'greet',
    personality: 'Hiếu khách, hay cười và thích làm ra vẻ nghiêm trang.',
    magicalQuirk: 'Bức tượng nhỏ ở cổng vườn có thể thức dậy để đón những người bạn.',
    likes: ['Chào hỏi', 'Bắt chước', 'Nằm trước cổng'],
    idleBehaviors: [
      'Nghê Con đang ngồi thẳng lưng, cố giữ vẻ uy nghiêm.',
      'Nghê ngáp một cái thật to rồi giả vờ như không có chuyện gì.',
      'Nghê Con đang tập cúi chào. Hình như hơi cúi quá sâu!',
      'Nghê nằm cạnh cổng, đuôi khẽ ve vẩy khi có gió.',
    ],
    actions: [
      {
        id: 'welcome',
        gesture: 'greet',
        label: 'Chào bạn',
        emoji: '👋',
        responses: [
          'Nghê Con đứng bật dậy, cúi chào rất trang trọng rồi mỉm cười.',
          'Nghê giơ chân chào bạn. Có vẻ đây là nghi thức đặc biệt của vườn!',
          'Nghê vui vẻ chạy một vòng quanh cổng để đón bạn.',
        ],
      },
      {
        id: 'copy-pose',
        gesture: 'mirror-pose',
        label: 'Bắt chước',
        emoji: '🪞',
        responses: [
          'Nghê cố bắt chước tư thế của bạn, nhưng chiếc đuôi cứ ve vẩy.',
          'Nghê đứng nghiêm như tượng. Một chiếc lá rơi trúng đầu!',
          'Nghê tạo dáng thật oai phong rồi tự ngắm mình đầy hài lòng.',
        ],
      },
      {
        id: 'belly-rest',
        gesture: 'settle',
        label: 'Nghỉ một chút',
        emoji: '☁️',
        responses: [
          'Nghê nằm xuống trước cổng, thở ra một tiếng thật mãn nguyện.',
          'Nghê gối đầu lên hai chân trước và lim dim nhìn khu vườn.',
          'Nghê lăn nhẹ sang bên rồi nằm im, chiếc đuôi vẫn ve vẩy.',
        ],
      },
    ],
  },
] as const;

export const DEFAULT_COMPANION_ID = 'silver-wolf';

export function getPetById(petId: string): SpiritPet {
  return SPIRIT_PETS.find((pet) => pet.id === petId) ?? SPIRIT_PETS[0]!;
}
