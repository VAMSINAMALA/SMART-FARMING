import React, { useState, useEffect } from 'react';
import '../styles/displayLoan.css';
import axios from 'axios';

const DisplayLoan = () => {
  const [loans, setLoans] = useState([]);
  const [selectedType, setSelectedType] = useState('');
  const [modalData, setModalData] = useState(null);

  useEffect(() => {
    axios.get('http://127.0.0.1:5000//loan/list')
      .then(response => setLoans(response.data.loans))
      .catch(error => console.error('Error fetching loans:', error));
  }, []);

  const openModal = (loan) => {
    setModalData(loan);
  };

  const closeModal = () => {
    setModalData(null);
  };

  const filteredLoans = selectedType
    ? loans.filter((loan) => loan.type === selectedType)
    : [];

  return (
    <div className="loan-container">
      <h1>Explore Loans</h1>

      <div className="dropdown-container">
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
        >
          <option value="">-- Select Loan Type --</option>
          <option value="personal">Personal Loan</option>
          <option value="gold">Gold Loan</option>
          <option value="agricultural">Agricultural Loan</option>
        </select>
      </div>

      <div className="loan-cards">
        {filteredLoans.map((loan, index) => (
          <div key={index} className="loan-card" onClick={() => openModal(loan)}>
            {loan.provider || loan.Provider}
          </div>
        ))}
      </div>

      {modalData && (
        <div className="loan-modal">
          <div className="modal-content">
            <button className="close-button" onClick={closeModal}>X</button>
            <h2>{modalData.provider}</h2>
            <p><strong>Type:</strong> {modalData.type}</p>
            <p><strong>Loan Amount:</strong> {modalData.loan_amount}</p>
            <p><strong>Interest Rate:</strong> {modalData.interest_rate}</p>
            <p><strong>Tenure:</strong> {modalData.tenure}</p>
            <p><strong>Processing Fee:</strong> {modalData.processing_fee}</p>
            <p><strong>Eligibility:</strong> {modalData.eligibility}</p>
            <p><strong>Required Documents:</strong></p>
            <ul>
              {modalData.required_documents?.map((doc, i) => (
                <li key={i}>{doc}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default DisplayLoan;
