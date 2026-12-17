import React from 'react';

import { ReactComponent as PlaceBetIcon } from "../../../../../../assets/img/bet-limit.svg";
import { ReactComponent as EmptyFavouriteIcon } from "../../../../../../assets/img/empty-favourite.svg";

const Favourite:React.FC = () => {
  return (
    <div className='w-full grid grid-cols-2 p-4 h-full'>
      <div className='flex flex-col items-center w-full text-center pt-6'>
        <h1 className='flex gap-4 items-center justify-center w-fit py-2 text-lg text-[#9E7512] border-b border-[#DFAE51]/30 font-extrabold'>
          <PlaceBetIcon className='h-8 ' />
          Place Bets and Save
        </h1>
        <p className='text-[#946E11] py-2 text-sm'>Place your Bet and then Save it!</p>
      </div>
      <div className='flex justify-center items-center h-full '>
        <EmptyFavouriteIcon className='w-[230px] text-[#85640A]' />
      </div>
    </div>
  )
}

export default Favourite