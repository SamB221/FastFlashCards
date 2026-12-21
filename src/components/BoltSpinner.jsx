import React from 'react';
import '/bolt.svg?url';

const BoltSpinner = () => {
    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50">
            <div className="relative flex size-20 items-center justify-center">
                <div className="absolute size-full rounded-full border-[6px] border-[#fc4d4d]/20 border-t-[#d31f1f] motion-safe:animate-spin"></div>
                <img src="/bolt.svg" alt="Loading" className="z-1 size-10 drop-shadow-[0_0_4px_#d31f1f] motion-safe:animate-[pulseGlow_1s_infinite_ease-in-out]" />
            </div>
        </div>
    );
};

export default BoltSpinner;
