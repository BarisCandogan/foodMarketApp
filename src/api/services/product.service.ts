import { ProductModel } from '../../types/models/product.model';
import { FOOD_KEYWORDS, MARKET_KEYWORDS } from '../../constants/Keywords/keywords';

export const filterProducts = (
  products: ProductModel[],
  type: string,
): ProductModel[] => {
  const keywords = type === 'food' ? FOOD_KEYWORDS : MARKET_KEYWORDS;
  return products.filter(product =>
    keywords.some(keyword => product.title.toLowerCase().includes(keyword)),
  );
};
