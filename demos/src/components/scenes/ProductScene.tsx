import { useLocale } from '../../hooks/useLocale';
import ActionButton from './ActionButton';

import type { ReactNode } from 'react';

type Props = {
  editor: ReactNode;
  onSave?: () => void;
};

const ProductScene = ({ editor, onSave }: Props) => {
  const { lang, messages: { product } } = useLocale();

  return (
    <>
      <h2>{product.title}</h2>
      <div className="row">
        <label className="field">
          {product.name}
          <input key={lang} defaultValue={product.nameValue} />
        </label>
        <label className="field">
          {product.price}
          <input defaultValue={product.priceValue} inputMode="numeric" />
        </label>
      </div>
      <div>{editor}</div>
      <div className="row">
        <span />
        <ActionButton onClick={onSave}>{product.save}</ActionButton>
      </div>
    </>
  );
};

export default ProductScene;
