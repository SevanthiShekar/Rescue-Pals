import '../styling/introduction.css'

const Introduction = ({heading="", subHeading=""}) => {
    return(<>
        <div className='introduction'>
            <h1>{heading}</h1>
            <p>{subHeading}</p>
        </div>
    </>)
}

export default Introduction;