import React, { useState } from 'react';

const LoanCards = ({ loanData }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState(null);

  const handleCardClick = (loan) => {
    setSelectedLoan(loan);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedLoan(null);
  };

  const renderInterestRates = (rates) => {
    return Object.keys(rates).map((amountRange, index) => (
      <div key={index} className="loan-detail">
        <strong>{amountRange}:</strong> {rates[amountRange]}
      </div>
    ));
  };

  const renderFeesAndCharges = (charges) => {
    return Object.keys(charges).map((charge, index) => (
      charges[charge] && (
        <div key={index} className="loan-detail">
          <strong>{charge.replace(/_/g, " ").toUpperCase()}:</strong> {charges[charge]}
        </div>
      )
    ));
  };

  return (
    <div className="loan-container">
      <div className="loan-cards">
        {loanData.map((loan, index) => (
          <div
            key={index}
            className="loan-card"
            onClick={() => handleCardClick(loan)}
          >
            <h3>{loan.provider}</h3>
            <p>{loan.loan_name}</p>
            <p>{loan.type}</p>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="loan-modal">
          <div className="modal-content">
            <button className="close-button" onClick={handleCloseModal}>X</button>
            {selectedLoan && (
              <div className="loan-modal-details">
                <h2>{selectedLoan.provider}</h2>
                <div className="loan-detail">
                  <strong>Loan Name:</strong> {selectedLoan.loan_name}
                </div>
                <div className="loan-detail">
                  <strong>Loan Type:</strong> {selectedLoan.type}
                </div>
                <div className="loan-detail">
                  <strong>Interest Rate:</strong>
                  {selectedLoan.interest_rate_by_amount
                    ? renderInterestRates(selectedLoan.interest_rate_by_amount)
                    : selectedLoan.interest_rate}
                </div>
                <div className="loan-detail">
                  <strong>Fees and Charges:</strong>
                  {renderFeesAndCharges(selectedLoan.fees_and_charges)}
                </div>
                <div className="loan-detail">
                  <strong>Eligibility Criteria:</strong>
                  <div><strong>Age:</strong> {selectedLoan.eligibility_criteria.age}</div>
                  <div><strong>Land Ownership:</strong> {selectedLoan.eligibility_criteria.land_ownership}</div>
                  <div><strong>Savings Account:</strong> {selectedLoan.eligibility_criteria.savings_account}</div>
                  {selectedLoan.eligibility_criteria.eligible_individuals && (
                    <div>
                      <strong>Eligible Individuals:</strong>
                      <ul>
                        {selectedLoan.eligibility_criteria.eligible_individuals.map((individual, index) => (
                          <li key={index}>{individual}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <div className="loan-detail">
                  <strong>Required Documents:</strong>
                  <ul>
                    {selectedLoan.required_documents.map((doc, index) => (
                      <li key={index}>{doc}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LoanCards;
