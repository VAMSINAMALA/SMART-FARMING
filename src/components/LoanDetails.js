import React from 'react';

const LoanDetails = ({ loan }) => {
  return (
    <div className="loan-modal-details">
      <h2>{loan.provider}</h2>
      <div className="loan-detail">
        <strong>Loan Name:</strong> {loan.loan_name}
      </div>
      <div className="loan-detail">
        <strong>Loan Type:</strong> {loan.type}
      </div>
      <div className="loan-detail">
        <strong>Interest Rate:</strong>
        {loan.interest_rate_by_amount
          ? Object.keys(loan.interest_rate_by_amount).map((amountRange, index) => (
              <div key={index}>
                <strong>{amountRange}:</strong> {loan.interest_rate_by_amount[amountRange]}
              </div>
            ))
          : loan.interest_rate}
      </div>
      <div className="loan-detail">
        <strong>Fees and Charges:</strong>
        {Object.keys(loan.fees_and_charges).map((charge, index) => (
          loan.fees_and_charges[charge] && (
            <div key={index}>
              <strong>{charge.replace(/_/g, " ").toUpperCase()}:</strong> {loan.fees_and_charges[charge]}
            </div>
          )
        ))}
      </div>
      <div className="loan-detail">
        <strong>Eligibility Criteria:</strong>
        <div><strong>Age:</strong> {loan.eligibility_criteria.age}</div>
        <div><strong>Land Ownership:</strong> {loan.eligibility_criteria.land_ownership}</div>
        <div><strong>Savings Account:</strong> {loan.eligibility_criteria.savings_account}</div>
        {loan.eligibility_criteria.eligible_individuals && (
          <div>
            <strong>Eligible Individuals:</strong>
            <ul>
              {loan.eligibility_criteria.eligible_individuals.map((individual, index) => (
                <li key={index}>{individual}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="loan-detail">
        <strong>Required Documents:</strong>
        <ul>
          {loan.required_documents.map((doc, index) => (
            <li key={index}>{doc}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default LoanDetails;
