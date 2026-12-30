import React from 'react';

interface DirectoryMatrixProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const WOMEN_SHAPES_LINKS = [
  { label: 'Hourglass Body Shape', path: '/body-shape/hourglass' },
  { label: 'Pear Body Shape', path: '/body-shape/pear' },
  { label: 'Apple Body Shape', path: '/body-shape/apple' },
  { label: 'Rectangle Body Shape', path: '/body-shape/rectangle' },
  { label: 'Inverted Triangle Shape', path: '/body-shape/inverted-triangle' },
];

const MEN_SHAPES_LINKS = [
  { label: "Men's Trapezoid Shape", path: '/mens-body-shape/trapezoid' },
  { label: "Men's Inverted Triangle", path: '/mens-body-shape/inverted-triangle' },
  { label: "Men's Rectangle Shape", path: '/mens-body-shape/rectangle' },
  { label: "Men's Triangle Shape", path: '/mens-body-shape/triangle' },
  { label: "Men's Oval Shape", path: '/mens-body-shape/oval' },
];

const WOMEN_CATEGORY_LINKS = [
  { label: 'Dresses for Hourglass', path: '/best-dresses-for-hourglass-body-shape' },
  { label: 'Dresses for Pear', path: '/best-dresses-for-pear-body-shape' },
  { label: 'Dresses for Apple', path: '/best-dresses-for-apple-body-shape' },
  { label: 'Dresses for Rectangle', path: '/best-dresses-for-rectangle-body-shape' },
  { label: 'Dresses for Inverted Triangle', path: '/best-dresses-for-inverted-triangle-body-shape' },
  { label: 'Jeans for Hourglass', path: '/best-jeans-for-hourglass-body-shape' },
  { label: 'Jeans for Pear', path: '/best-jeans-for-pear-body-shape' },
  { label: 'Jeans for Apple', path: '/best-jeans-for-apple-body-shape' },
  { label: 'Jeans for Rectangle', path: '/best-jeans-for-rectangle-body-shape' },
  { label: 'Jeans for Inverted Triangle', path: '/best-jeans-for-inverted-triangle-body-shape' },
  { label: 'Tops for Hourglass', path: '/best-tops-for-hourglass-body-shape' },
  { label: 'Tops for Pear', path: '/best-tops-for-pear-body-shape' },
  { label: 'Tops for Apple', path: '/best-tops-for-apple-body-shape' },
  { label: 'Tops for Rectangle', path: '/best-tops-for-rectangle-body-shape' },
  { label: 'Tops for Inverted Triangle', path: '/best-tops-for-inverted-triangle-body-shape' },
];

const MEN_OUTFIT_AND_COMPARE_LINKS = [
  { label: 'Outfits for Trapezoid Men', path: '/best-outfits-for-trapezoid-men' },
  { label: 'Outfits for Inverted Triangle Men', path: '/best-outfits-for-inverted-triangle-men' },
  { label: 'Outfits for Rectangle Men', path: '/best-outfits-for-rectangle-men' },
  { label: 'Outfits for Triangle Men', path: '/best-outfits-for-triangle-men' },
  { label: 'Outfits for Oval Men', path: '/best-outfits-for-oval-men' },
  { label: 'Hourglass vs. Pear Shape', path: '/hourglass-vs-pear-body-shape' },
  { label: 'Apple vs. Pear Shape', path: '/apple-vs-pear-body-shape' },
  { label: 'Rectangle vs. Hourglass Shape', path: '/rectangle-vs-hourglass-body-shape' },
  { label: 'Inverted Triangle vs. Rectangle', path: '/inverted-triangle-vs-rectangle-body-shape' },
  { label: 'Trapezoid vs. Inverted Triangle (Men)', path: '/trapezoid-vs-inverted-triangle-men' },
];

export const DirectoryMatrix: React.FC<DirectoryMatrixProps> = ({
  currentPath,
  onNavigate,
}) => {
  const renderLink = (item: { label: string; path: string }) => {
    const isActive = currentPath === item.path;
    return (
      <li key={item.path}>
        <a
          href={item.path}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(item.path);
          }}
          className={`text-xs sm:text-sm transition-colors hover:text-[#B45309] underline-offset-4 hover:underline ${
            isActive ? 'font-semibold text-[#B45309] underline' : 'text-stone-600'
          }`}
        >
          {item.label}
        </a>
      </li>
    );
  };

  return (
    <section
      aria-label="Style guide directory"
      className="border-t border-stone-200 pt-10 mt-12 space-y-8"
    >
      {/* Browse by Body Shape */}
      <div>
        <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#18181B] mb-4">
          Browse by Body Shape
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">
              Women&apos;s Proportions
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {WOMEN_SHAPES_LINKS.map(renderLink)}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">
              Men&apos;s Proportions
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {MEN_SHAPES_LINKS.map(renderLink)}
            </ul>
          </div>
        </div>
      </div>

      {/* Popular Outfit & Comparison Guides */}
      <div>
        <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#18181B] mb-4">
          Popular Outfit &amp; Comparison Guides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white border border-stone-200 rounded-2xl p-5 sm:p-6">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">
              Dresses, Jeans &amp; Tops Guides
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {WOMEN_CATEGORY_LINKS.map(renderLink)}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">
              Men&apos;s Outfits &amp; Shape Comparisons
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {MEN_OUTFIT_AND_COMPARE_LINKS.map(renderLink)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
