type DealCard = {
  id: number;
  titleTop: string;
  titleBottom: string;
  subtitle: string;
  discount: string;
  note: string;
  bgClass: string;
};

export const DEAL_CARDS: DealCard[] = [
  {
    id: 1,
    titleTop: "New User",
    titleBottom: "Offer",
    subtitle: "UP TO",
    discount: "20%",
    note: "OFF",
    bgClass: "bg-[radial-gradient(circle_at_top,_#FFC6A6,_#F49FD6)]",
  },
  {
    id: 2,
    titleTop: "Black Friday",
    titleBottom: "Offers",
    subtitle: "UP TO",
    discount: "20%",
    note: "OFF",
    bgClass: "bg-[radial-gradient(circle_at_top,_#E2E2E2,_#C5C5C5)]",
  },
  {
    id: 3,
    titleTop: "New User",
    titleBottom: "Offer",
    subtitle: "UP TO",
    discount: "20%",
    note: "OFF",
    bgClass: "bg-[radial-gradient(circle_at_top,_#FFC7BE,_#F7ABC7)]",
  },
  {
    id: 4,
    titleTop: "New User",
    titleBottom: "Offer",
    subtitle: "UP TO",
    discount: "20%",
    note: "OFF",
    bgClass: "bg-[radial-gradient(circle_at_top,_#FFC7BE,_#F7ABC7)]",
  },
];