<template>
    <div class="tips-container" id="tips">
        <h1>LES BONS TUYAUX</h1>
        <h2>Porto</h2>
        <span>
            There are a ton of great hotels in Porto, but here is a good selection:
        </span>
        <individual-hotel
            v-for="hotel in hotelsPorto" :key="hotel"
            :imgSrc=hotel.img
            :hotelName=hotel.name
            :url=hotel.link
        />

        <img class="flowers-minor-transition" :src="flowersImg">
        <h2>Near the Quinta</h2>
        <span>
            The closest big city near the Quinta is called Viseu.<br>
            The closest towns are Melo and Gouveia.<br>
            You will find great rural places all around.<br>
            All taxis in the area are notified of the event and will be available for the night of July 10th.
        </span>
        <individual-hotel
            v-for="hotel in hotelsGouveia" :key="hotel"
            :imgSrc=hotel.img
            :hotelName=hotel.name
            :url=hotel.link
        />
    </div>
</template>

<script>
import individualHotel from './individual-hotel.vue';
import flowersImg from '../../assets/Flower_pattern_1.png';

import hotelPorto1 from '../../assets/hotels/HotelPorto1.jpg';
import hotelPorto2 from '../../assets/hotels/HotelPorto2.jpg';
import hotelPorto3 from '../../assets/hotels/HotelPorto3.jpg';
import hotelPorto4 from '../../assets/hotels/HotelPorto4.jpg';
import hotelPorto5 from '../../assets/hotels/HotelPorto5.jpg';
import hotelPorto6 from '../../assets/hotels/HotelPorto6.jpg';

import hotelGouveia1 from '../../assets/hotels/HotelGouveia1.jpg';
import hotelGouveia2 from '../../assets/hotels/HotelGouveia2.jpg';
import hotelGouveia3 from '../../assets/hotels/HotelGouveia3.jpg';
import hotelGouveia4 from '../../assets/hotels/HotelGouveia4.jpg';
import hotelGouveia5 from '../../assets/hotels/HotelGouveia5.jpg';

class Hotel {
    constructor(img, name, link) {
        this.img = img;
        this.name = name;
        this.link = link;
    }
}

export default {
    components: {
        individualHotel
    },
    data() {
        return {
            flowersImg,
            hotelsPorto: [
                new Hotel(
                    hotelPorto1,
                    "Porto Charming Hotel",
                    "https://maps.app.goo.gl/vXXMXqtGwNsY1Dwu7"),
                new Hotel(
                    hotelPorto2,
                    "Porto Domus Hotel",
                    "https://maps.app.goo.gl/mMQyv2ampvWBedXE7"),
                new Hotel(
                    hotelPorto3,
                    "Moov Hotel Porto Centro",
                    "https://maps.app.goo.gl/mCTXqjV38jRhym2T6"),
                new Hotel(
                    hotelPorto4,
                    "Porto Palácio Hotel",
                    "https://maps.app.goo.gl/MykcZygKnLCPxeH38"),
                new Hotel(
                    hotelPorto5,
                    "HF Ipanema Porto",
                    "https://maps.app.goo.gl/A6EhrAsHq3eK758B9"),
                new Hotel(
                    hotelPorto6,
                    "Hotel Acta The Avenue",
                    "https://maps.app.goo.gl/nsk8UEXFeeXWvVbW9")
            ],
            hotelsGouveia: [
                new Hotel(
                    hotelGouveia1,
                    "Quinta das Cegonhas",
                    "https://maps.app.goo.gl/VwxjpSP7vr3KDop99"),
                new Hotel(
                    hotelGouveia2,
                    "Terra Mista Alojamento Local",
                    "https://maps.app.goo.gl/ymQSLTkAF4sDFsSQ7"),
                new Hotel(
                    hotelGouveia3,
                    "Hotel Eurosol Gouveia",
                    "https://maps.app.goo.gl/UMVuQ1i2er2GgzW17"),
                new Hotel(
                    hotelGouveia4,
                    "Hotel Rural Madre de Água",
                    "https://maps.app.goo.gl/ZTmB2BPTD9K1fwJT8"),
                new Hotel(
                    hotelGouveia5,
                    "Hotel Eurosol Seia Camelo",
                    "https://maps.app.goo.gl/Fd1RHrzV2vb3PZNf8")
            ]
        }
    }
}
</script>

<style scoped>
.tips-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: calc(100% - 2rem);
    gap: 0.5rem;
    font-family: var(--main-font);
    padding: 0 1rem;
}
.flowers-minor-transition {
    width: 70%;
    mix-blend-mode: multiply;
    opacity: 20%;
    padding: 0.5rem 0;
}
h1 {
    font-weight: 700;
    font-size: large;
}
h2 {
    font-weight: 400;
    font-size: medium;
}
span {
    font-weight: 300;
    font-size: x-small;
}
</style>
