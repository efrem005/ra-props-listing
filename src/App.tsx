import etsyData from '../data/etsy.json'
import Listing from './components/Listing'
import type { EtsyListing } from './types/etsy'

function App() {
  return (
    <div className="container">
      <Listing items={etsyData as EtsyListing[]} />
    </div>
  );
}

export default App;
