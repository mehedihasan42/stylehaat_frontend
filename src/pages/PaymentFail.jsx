import React from 'react';

const PaymentFail = () => {
    return (
        <div className="text-center py-10">
            <h1 className="text-2xl font-bold text-red-600">Payment Failed</h1>
            <p className="mt-2">Your payment has failed. Please try again.</p>
        </div>
    );
};

export default PaymentFail;