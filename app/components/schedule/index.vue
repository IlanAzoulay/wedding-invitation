<template>
    <div class="schedule-container">

        <div id="july8">
            <day-header
                :title="$t('july 8 title')"
                :subtitle="$t('july 8 subtitle')"
                :photo1=imgPorto3
                :photo2=imgPorto4
                :optional=true
            />
            <span v-html="$t('july 8 details')"></span>
        </div>
        <img class="flowers-minor-transition" :src="flowersImg">

        <div id="july9">
            <day-header
                :title="$t('july 9 title')"
                :subtitle="$t('july 9 subtitle')"
                :photo1=imgPedraAlta1
                :photo2=imgPedraAlta8
                :optional=true
                :flip-rotation=true
            />
            <span v-html="$t('july 9 details')"></span>
        </div>
        <img class="flowers-minor-transition" :src="flowersImg">

        <div id="july10">
            <day-header
                :title="$t('july 10 title')"
                :subtitle="$t('july 10 subtitle')"
                :photo1=imgPedraAlta6
                :photo2=imgPedraAlta7
            />
            <span v-html="$t('july 10 details')"></span>
        </div>
        <img class="flowers-minor-transition" :src="flowersImg">

        <div id="july11">
            <day-header
                :title="$t('july 11 title')"
                :subtitle="$t('july 11 subtitle')"
                :photo1=imgPedraAlta2
                :photo2=imgPedraAlta3
                :flip-rotation=true
            />
            <span v-html="$t('july 11 details')"></span>
        </div>
        <img class="flowers-minor-transition" :src="flowersImg">

        <div id="july12">
            <day-header
                :title="$t('july 12 title')"
                :subtitle="$t('july 12 subtitle')"
                :photo1=imgPorto1
                :photo2=imgPorto2
                :optional=true
            />
            <span v-html="$t('july 12 details')"></span>
        </div>
    </div>
</template>

<script>
import dayHeader from './dayHeader.vue'
import flowersImg from '../../assets/Flower_pattern_1.png'

import imgPedraAlta1 from '../../assets/PedraAlta1.png'
import imgPedraAlta2 from '../../assets/PedraAlta2.png'
import imgPedraAlta3 from '../../assets/PedraAlta3.png'
import imgPedraAlta6 from '../../assets/PedraAlta6.png'
import imgPedraAlta7 from '../../assets/PedraAlta7.png'
import imgPedraAlta8 from '../../assets/PedraAlta8.png'

import imgPorto1 from '../../assets/Porto1.png'
import imgPorto2 from '../../assets/Porto2.png'
import imgPorto3 from '../../assets/Porto3.png'
import imgPorto4 from '../../assets/Porto4.png'

export default {
    components: {
        dayHeader
    },
    data() {
        return {
            flowersImg,
            imgPedraAlta1,
            imgPedraAlta2,
            imgPedraAlta3,
            imgPedraAlta6,
            imgPedraAlta7,
            imgPedraAlta8,
            imgPorto1,
            imgPorto2,
            imgPorto3,
            imgPorto4,
        }
    }
}
</script>

<style scoped>
.schedule-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
    text-align: center;
    padding: 1rem;
}
span {
    display: block;
    font-family: var(--main-font);
    font-weight: 300;
    font-size: small;
    padding: 0 2rem;
    text-align: center;
    white-space: normal;
}
.flowers-minor-transition {
    width: 90%;
    opacity: 40%;
    padding: 1rem 0;
}
/* Computer */
@media (min-width: 768px) {
    .schedule-container {
        width: var(--computer-width);
    }
}
</style>