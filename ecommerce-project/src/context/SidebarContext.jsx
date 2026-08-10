import { createContext, useContext, useState} from 'react';

const SidebarContext = createContext(null);

const DEFAULT_FILTERS = {
    categories: [],
    priceRange: 'all',
};

export function SidebarProvider({ children }) {
    const [isOpen, setIsOpen] = useState(false);
    const [filters, setFilters] = useState(DEFAULT_FILTERS);

    const openSidebar = () => setIsOpen(true);
    const closeSidebar = () => setIsOpen(false);
    const toggleSidebar = () => setIsOpen((open) => !open);

    const toggleCategory = (keyword) => {
        setFilters((prev) => {
            const alreadySelected = prev.categories.includes(keyword);
            const categories = alreadySelected
                ? prev.categories.filter((c) => c !== keyword)
                : [...prev.categories, keyword];
            return { ...prev, categories };
        });
    };

    const setPriceRange = (priceRange) => {
        setFilters((prev) => ({ ...prev, priceRange }));
    };

    const clearFilters = () => setFilters(DEFAULT_FILTERS);

    return (
        <SidebarContext.Provider
            value={{
                isOpen,
                openSidebar,
                closeSidebar,
                toggleSidebar,
                filters,
                toggleCategory,
                setPriceRange,
                clearFilters,
            }}
        >
            {children}
        </SidebarContext.Provider>
    );
}

export function useSidebar() {
    const context = useContext(SidebarContext);
    if (!context) {
        throw new Error('useSidebar must be used within a SidebarProvider');
    }
    return context;
}
