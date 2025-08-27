import bkash from '../../../../assets/payment/bkash.png';
import nagad from '../../../../assets/payment/nogod.png';
import mastercard from '../../../../assets/payment/master.png' ;
import visa from '../../../../assets/payment/visa.png';
import Image from 'next/image';

const PaymentOptions = () => {
    return (
        <div className='px-4 md:px-8 lg:px-12 space-y-5'>
            <div className='flex justify-between items-center'>
                <div className='flex justify-center items-center gap-2'>
                    <input type="radio" name="payment" />
                    <p>Bank</p>
                </div>
                <div className='flex justify-center items-center gap-1.5 md:gap-3'>
                  <Image src={bkash} className='w-12 md:w-16' alt="" />
                  <Image src={nagad} className='w-12 md:w-16' alt="" />
                  <Image src={mastercard} className='w-8 md:w-16' alt="" />
                  <Image src={visa} className='w-8 md:w-16' alt="" />
                
                </div>
            </div>
            <div>
                <div className='flex justify-start items-center gap-2'>
                    <input type="radio" name="payment" />
                    <p>Cash on delivery</p>
                </div>
            </div>
        </div>

    );
};

export default PaymentOptions;