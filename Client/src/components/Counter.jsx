import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import "../styling/counter.css"

const Counter = ({count, setCount}) => {

    /*
    stopPropagation(): prevents click from reaching <Link>
    preventDefault(): prevents navigation behavior
     */
   
    const increaseCount = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if(count < 5)
        {
            setCount(c => c + 1)
        }
    }

    const decreaseCount = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if(count > 1)
        {
            setCount(c => c - 1)
        }
    }

    return(
        <div className='counter'>
            <button onClick={increaseCount}><AddIcon/></button>
            <h1>{count}</h1>
            <button onClick={decreaseCount}><RemoveIcon/></button>
        </div>
    )
}

export default Counter