
'use client'
import { useState } from "react";
import ReactSlider from "react-slider";
import './PriceRange.css'

const min = 100;
const max = 20000;

const PriceRange = () => {
    const [values, setValues] = useState([min, max])
    console.log("console",values);
    return (
        <div className="relative cursor-pointer">
            <div className="flex justify-between text-slate-700">
                <p>{`$${values[0]}`}</p>
                <p>{`$${values[1]}`}</p>
            </div>
            <ReactSlider
                className="horizontal-slider h-[40px]"
                thumbClassName="rounded-full size-8 border border-gray-400 text-white bg-gray-300 text-center text-xs"
                trackClassName="example-track"
                defaultValue={[0, 10000]}
                ariaLabel={['Lower thumb', 'Upper thumb']}
                ariaValuetext={state => `Thumb value ${state.valueNow}`}
          
                pearling
                max={100000}
                min={100}
                minDistance={5}
                onChange={(value, index) =>setValues(value) }
            />
        </div>
    );
};

export default PriceRange;