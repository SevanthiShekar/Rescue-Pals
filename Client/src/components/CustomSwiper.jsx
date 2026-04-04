import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import "../styling/swiper.css"

const CustomSwiper = ({images=[], delay=3000, folder="", subfolder=""}) => {
    const url = `${import.meta.env.VITE_API_URL}/uploads/${folder}` + (subfolder ? `/${subfolder}` : "")
    return(<>
    <Swiper
        className='custom-swiper'
        modules={[Pagination, Autoplay]}
        slidesPerView={1}
        spaceBetween={10}     
        loop={images.length > 1} 
        speed={600}
        pagination={{ clickable: true }}
        autoplay={{ delay }}
    >
        {images.map ((img) => {
            // console.log(url+`/${img}`)
            return(
                <SwiperSlide key={img} className='slide'>
                    <img src={url + `/${img}`} alt={`${folder} images`}/>
                </SwiperSlide>
            )})
        }
    </Swiper>
    </>)
}

export default CustomSwiper