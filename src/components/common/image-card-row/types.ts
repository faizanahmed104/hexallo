export type ImageCard = {
  id: number;
  image: string;
  title: string;
  description: string;
};

export type ImageCardRowProps = {
  title: string;
  cards: ImageCard[];
  className?: string;
  cardClassName?: string;
  columns?: {
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  showArrow?: boolean;
  onArrowClick?: () => void;
};

export type CardProps = {
  card: ImageCard;
};
