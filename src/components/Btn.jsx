import { toast } from 'react-hot-toast'

const Btn = ({text, title}) => {
  return (
        <>
                
      <button onClick={() => toast.success(title + ' added to cart')} className="mt-5 w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors">
        {text}
      </button>
        </>
  )
}

export default Btn