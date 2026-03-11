import type { EtsyListing } from '../types/etsy'

interface ListingProps {
  items?: EtsyListing[];
}

function Listing({ items = [] }: ListingProps) {

  const formatPrice = (price: string, currencyCode: string): string => {
    const numPrice = parseFloat(price).toFixed(2);
    switch (currencyCode) {
      case 'USD':
        return `$${numPrice}`;
      case 'EUR':
        return `€${numPrice}`;
      case 'GBP':
        return `£${numPrice}`;
      default:
        return `${currencyCode} ${numPrice}`;
    }
  }
  
  const getStockClass = (quantity: number): 'stock-low' | 'stock-medium' | 'stock-high' => {
    if (quantity <= 10) return 'stock-low';
    if (quantity <= 20) return 'stock-medium';
    return 'stock-high';
  }
  
  const truncateTitle = (title: string | undefined): string => {
    const text = title ?? '';
    return text.length > 50 ? text.slice(0, 50) + '…' : text;
  }

  return (
    <div className="product-grid">
      {items.map((item) =>
        item.state === 'active' &&
        (
        <div key={item.listing_id} className="product-card">
          <img
            src={item.MainImage?.url_570xN}
            alt={truncateTitle(item.title)}
            className="product-image"
          />
          <div className="product-info">
            <h3 className="product-title">{truncateTitle(item.title)}</h3>
            <div className="price-container">
              <div className="product-price">
                {formatPrice(item.price, item.currency_code)}
              </div>
              <span className={`stock-badge ${getStockClass(item.quantity)}`}>
                {item.quantity} left
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Listing;
