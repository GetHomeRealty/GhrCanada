import { Search, Chevron } from './Icons';
import SearchBar from './SearchBar';

// Grey "FIND YOUR PERFECT PROPERTY" band at the top of the current site's
// listing pages: one search box with a red SEARCH button and "Advanced Search".
export default function FindProperty({ action = '/properties', name = 'place', value = '', placeholder = 'Type your Address | City', q = {}, advanced = true }) {
  return (
    <section className="bg-[#f5f5f5] px-3 pb-[30px] pt-10 text-center md:pt-[60px]">
      <h1 className="text-[22px] font-bold uppercase leading-8 text-[#212529] md:text-[27px]">Find your perfect property</h1>
      <form action={action} className="mx-auto mt-[15px] flex max-w-[1000px] border-2 border-brand bg-brand">
        <label htmlFor={`fp-${name}`} className="sr-only">{placeholder}</label>
        <input id={`fp-${name}`} name={name} defaultValue={value} placeholder={placeholder} className="h-[57px] min-w-0 flex-1 bg-white px-3 text-base outline-none" />
        <button className="flex w-[110px] items-center justify-center gap-2 px-4 text-[17px] uppercase text-white hover:bg-brand-dark sm:w-[200px] sm:px-[25px]">
          <Search className="h-4 w-4" />Search
        </button>
      </form>
      {advanced && (
        <details className="mx-auto mt-[15px] max-w-[1100px] text-left">
          <summary className="flex cursor-pointer list-none items-center justify-center gap-1 text-base text-[#393939]">Advanced Search <Chevron className="h-4 w-4" /></summary>
          <div className="mt-4"><SearchBar q={q} /></div>
        </details>
      )}
    </section>
  );
}

// Full-width card grid used by the listing pages (4 across on wide screens).
export function CardGrid({ children }) {
  return <div className="grid gap-x-[36px] gap-y-[30px] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{children}</div>;
}
