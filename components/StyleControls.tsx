import React from 'react';
import { BrandStyles } from '../types';

interface StyleControlsProps {
  styles: BrandStyles;
  setStyles: React.Dispatch<React.SetStateAction<BrandStyles>>;
}

const StyleControls: React.FC<StyleControlsProps> = ({ styles, setStyles }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setStyles((prevStyles) => ({
      ...prevStyles,
      [name]: value,
    }));
  };

  const Control: React.FC<{ label: string; name: keyof BrandStyles; type?: string; value: string; }> = ({ label, name, type = 'text', value }) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
        {label}
      </label>
      <div className="relative">
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={handleChange}
          className="w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
        {type === 'color' && (
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <div className="w-5 h-5 rounded-full border border-slate-400" style={{ backgroundColor: value }}></div>
            </div>
        )}
      </div>
    </div>
  );

  const SelectControl: React.FC<{ label: string; name: keyof BrandStyles; value: string; children: React.ReactNode }> = ({ label, name, value, children }) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">
        {label}
      </label>
      <div className="relative">
        <select
          id={name}
          name={name}
          value={value}
          onChange={handleChange}
          className="w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 appearance-none pr-8"
        >
          {children}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
          <svg className="w-4 h-4 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </div>
      </div>
    </div>
  );
  
  const fontFamilies = [
    'Arial, sans-serif',
    'Verdana, sans-serif',
    'Helvetica, sans-serif',
    'Tahoma, sans-serif',
    'Georgia, serif',
    'Times New Roman, serif',
    'Courier New, monospace',
  ];

  const fontSizes = Array.from({ length: 50 }, (_, i) => `${i + 1}px`);

  const imageWidths = [
      ...Array.from({ length: (300 - 150) / 10 + 1 }, (_, i) => `${150 + i * 10}px`),
      '350px', '400px', '450px', '500px', '550px', '600px'
  ];

  const textBoxWidths = [
      '100%', '90%', '80%', '75%', '50%',
      ...Array.from({ length: (300 - 150) / 10 + 1 }, (_, i) => `${150 + i * 10}px`),
  ];

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-semibold mb-4 border-b border-slate-200 dark:border-slate-700 pb-2">Brand Styles</h2>
      <div className="space-y-4">
        <SelectControl label="Font Family" name="fontFamily" value={styles.fontFamily}>
          {fontFamilies.map(font => <option key={font} value={font}>{font.split(',')[0]}</option>)}
        </SelectControl>
        
        <SelectControl label="Font Size" name="fontSize" value={styles.fontSize}>
          {fontSizes.map(size => <option key={size} value={size}>{size}</option>)}
        </SelectControl>

        <Control label="Font Color" name="fontColor" type="color" value={styles.fontColor} />

        <SelectControl label="Image Width" name="imageWidth" value={styles.imageWidth}>
          {imageWidths.map(width => <option key={width} value={width}>{width}</option>)}
        </SelectControl>
        
        <SelectControl label="Text Box Width" name="textBoxWidth" value={styles.textBoxWidth}>
           {textBoxWidths.map(width => <option key={width} value={width}>{width}</option>)}
        </SelectControl>

        <Control label="Text Box Height (e.g., auto)" name="textBoxHeight" value={styles.textBoxHeight} />
      </div>
    </div>
  );
};

export default StyleControls;