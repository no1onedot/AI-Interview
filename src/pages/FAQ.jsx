import { ArrowUpNarrowWide, CornerRightUp } from 'lucide-react';
import React from 'react'

const FAQ = () => {
  
  const [questions, setQuestions] = React.useState([
   
  ]);
  const handleUpvote = (index) => {
    if (questions[index].voted){ 
      const newQuestions = [...questions];
      newQuestions[index].upvotes -= 1;
      setQuestions(newQuestions);
      newQuestions[index].voted = false;
      return;
    }; // Prevent multiple upvotes
    const newQuestions = [...questions];
    newQuestions[index].upvotes += 1;
    setQuestions(newQuestions);
    newQuestions[index].voted = true;
   
  }

  return (
    <div className='relative py-24 w-full h-full items-center justify-center p-4' >
      <div className=' flex flex-col w-full gap-3'>
        <div className='  text-purple-600 text-bold  text-center font-extrabold text-2xl sm:text-4xl'>Frequently Asked Questions</div>
        <div className="flex flex-col gap-6 border-2 border-purple-600 rounded-2xl
                mx-6 md:mx-16 lg:mx-24 xl:mx-32 py-8
                bg-purple-950/20 backdrop-blur-sm
                hover:border-purple-400 transition-all duration-500">
          <button
  disabled
  className="
    px-8 py-3
    rounded-xl
    bg-red-600
    text-white
    font-bold
    cursor-not-allowed
    opacity-70
    animate-pulse
    shadow-[0_0_20px_rgba(239,68,68,0.6)]
  "
>
  🚧 Coming Soon
</button>
        </div>
      </div>
    </div>
  )
}

export default FAQ