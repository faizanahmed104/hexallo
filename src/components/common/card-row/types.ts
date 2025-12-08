export interface CardProps {
  data: CardItem;
  bgCard?: string;
  className?: string;
  cardShadow?: boolean;
}

export type CardItem = {
  id: number;
  category: string;
  title: string;
  time: string;
  location: string;
  priceLabel: string;
  priceValue: string;
  image: string;
};

export type CardRowProps = {
  title: string;
  data: CardItem[];
  className?: string;
  cardClassName?: string;
  columns?: {
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  showArrow?: boolean;
  bgCard?: string;
  cardShadow?: boolean;
  onArrowClick?: () => void;
};
