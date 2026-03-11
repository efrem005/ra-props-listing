export interface EtsyMainImage {
  url_570xN: string;
}

export interface EtsyListing {
  state: "active" | "removed";
  listing_id: number;
  url: string;
  MainImage?: EtsyMainImage;
  title?: string;
  currency_code: string;
  price: string;
  quantity: number;
}
