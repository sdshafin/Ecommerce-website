// Reusable quantity stepper used on both ProductDetails and Cart pages
function QuantityControl({ quantity, onDecrease, onIncrease, min = 1, max = 20 }) {
  return (
    <div className="qty-control" role="group" aria-label="Quantity selector">
      <button
        type="button"
        className="qty-control__btn"
        onClick={onDecrease}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="qty-control__value" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        className="qty-control__btn"
        onClick={onIncrease}
        disabled={quantity >= max}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}

export default QuantityControl;
