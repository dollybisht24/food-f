import React, { useState } from 'react';
import PaymentMethods from '../../components/PaymentMethods/PaymentMethods';
import './PaymentTest.css';

const PaymentTest = () => {
  const [selectedMethod, setSelectedMethod] = useState(null);
  const testAmount = 599;

  const handlePaymentSelect = (method) => {
    setSelectedMethod(method);
    console.log('Payment method selected:', method);
  };

  return (
    <div className="payment-test-page">
      <div className="test-header">
        <h1>🧪 Payment Gateway Test Page</h1>
        <p>Test all payment methods and interactions</p>
      </div>

      <div className="test-info">
        <div className="info-card">
          <h3>📊 Test Status</h3>
          <p>Selected Method: <strong>{selectedMethod || 'None'}</strong></p>
          <p>Test Amount: <strong>₹{testAmount}</strong></p>
        </div>
      </div>

      <div className="payment-component-container">
        <PaymentMethods
          onPaymentSelect={handlePaymentSelect}
          selectedMethod={selectedMethod}
          orderAmount={testAmount}
        />
      </div>

      <div className="test-results">
        <h3>✅ Test Checklist</h3>
        <ul className="checklist">
          <li>
            <input type="checkbox" id="test1" />
            <label htmlFor="test1">Payment options display correctly</label>
          </li>
          <li>
            <input type="checkbox" id="test2" />
            <label htmlFor="test2">Saved cards section visible</label>
          </li>
          <li>
            <input type="checkbox" id="test3" />
            <label htmlFor="test3">Card form appears on selection</label>
          </li>
          <li>
            <input type="checkbox" id="test4" />
            <label htmlFor="test4">Card number auto-formats</label>
          </li>
          <li>
            <input type="checkbox" id="test5" />
            <label htmlFor="test5">UPI form appears on selection</label>
          </li>
          <li>
            <input type="checkbox" id="test6" />
            <label htmlFor="test6">Net banking options show</label>
          </li>
          <li>
            <input type="checkbox" id="test7" />
            <label htmlFor="test7">Wallet list displays</label>
          </li>
          <li>
            <input type="checkbox" id="test8" />
            <label htmlFor="test8">COD info shows</label>
          </li>
          <li>
            <input type="checkbox" id="test9" />
            <label htmlFor="test9">Offers section visible</label>
          </li>
          <li>
            <input type="checkbox" id="test10" />
            <label htmlFor="test10">Security badges display</label>
          </li>
        </ul>
      </div>

      <div className="test-actions">
        <button onClick={() => setSelectedMethod(null)} className="reset-btn">
          Reset Test
        </button>
        <button onClick={() => alert('All tests passed! ✅')} className="pass-btn">
          Mark as Passed
        </button>
      </div>
    </div>
  );
};

export default PaymentTest;
