export interface Product {
  id: string;
  name: string;
  category: string;
  color: string;
  price: number;
  imageUrl: string;
}

export const mockProducts: Product[] = [
  {
    id: "p1",
    name: "쿨썸머 린넨 반팔 셔츠",
    category: "상의",
    color: "화이트",
    price: 35000,
    imageUrl: "https://storage.googleapis.com/your-bucket-name/item1.jpg",
  },
  {
    id: "p2",
    name: "베이직 코튼 반바지",
    category: "하의",
    color: "베이지",
    price: 28000,
    imageUrl: "https://storage.googleapis.com/your-bucket-name/item2.jpg",
  },
  {
    id: "p3",
    name: "바캉스 플라워 원피스",
    category: "원피스",
    color: "레드",
    price: 52000,
    imageUrl: "https://storage.googleapis.com/your-bucket-name/item3.jpg",
  },
  {
    id: "p4",
    name: "스트라이프 마린 티셔츠",
    category: "상의",
    color: "네이비",
    price: 24000,
    imageUrl: "https://storage.googleapis.com/your-bucket-name/item4.jpg",
  },
  {
    id: "p5",
    name: "와이드 데님 팬츠",
    category: "하의",
    color: "라이트블루",
    price: 45000,
    imageUrl: "https://storage.googleapis.com/your-bucket-name/item5.jpg",
  },
  {
    id: "p6",
    name: "썸머 니트 가디건",
    category: "아우터",
    color: "스카이블루",
    price: 39000,
    imageUrl: "https://storage.googleapis.com/your-bucket-name/item6.jpg",
  },
  {
    id: "p7",
    name: "비치웨어 랩 스커트",
    category: "하의",
    color: "옐로우",
    price: 32000,
    imageUrl: "https://storage.googleapis.com/your-bucket-name/item7.jpg",
  },
  {
    id: "p8",
    name: "오버핏 린넨 자켓",
    category: "아우터",
    color: "아이보리",
    price: 78000,
    imageUrl: "https://storage.googleapis.com/your-bucket-name/item8.jpg",
  },
  {
    id: "p9",
    name: "배색 카라 피케셔츠",
    category: "상의",
    color: "블랙",
    price: 29000,
    imageUrl: "https://storage.googleapis.com/your-bucket-name/item9.jpg",
  },
  {
    id: "p10",
    name: "나일론 카고 숏팬츠",
    category: "하의",
    color: "카키",
    price: 34000,
    imageUrl: "https://storage.googleapis.com/your-bucket-name/item10.jpg",
  },
];
