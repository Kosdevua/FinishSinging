import { Search, X } from 'lucide-react'
export default function SearchBar({ value, onChange }) {
  return <label className="search-box"><Search size={17} aria-hidden="true"/><input aria-label="Пошук за назвою або виконавцем" placeholder="Знайти трек або виконавця" value={value} onChange={e => onChange(e.target.value)}/>{value && <button aria-label="Очистити пошук" onClick={() => onChange('')}><X size={16}/></button>}</label>
}
