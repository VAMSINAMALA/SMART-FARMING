import React, { useState, useEffect } from 'react';
import LoanCards from './LoanCards'; // Import LoanCards component
import '../styles/displayLoan.css';


const LoanPage = () => {
  const [loanData, setLoanData] = useState([]);

  useEffect(() => {
    // Simulate fetching loan data from an API (you can replace it with an actual API call)
    const fetchLoanData = async () => {
      const response = await fetch('/loan_details.json');
      const data = await response.json();
      setLoanData(data.loans); // Assuming the loan data is in "loans" key
    };

    fetchLoanData();
  }, []);

  return (
    <div className="loan-page">
      <h1>Loan Options</h1>
      <LoanCards loanData={loanData} />
    </div>
  );
};

export default LoanPage;
