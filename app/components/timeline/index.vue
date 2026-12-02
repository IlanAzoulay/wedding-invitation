<template>
    <h1 style="opacity: 90%;" id="timeline">
        <img class="header-img" src="../../assets/Icon_Calendar.png">
        {{ $t('summary').toUpperCase() }}
    </h1>

    <div class="timeline-grid">

        <img class="icon-img" :src=iconPorto>
        <span class="rectangle-handdrawn" v-on:click="scrollTo('july8')">
            <img class="step-img step-circle" :src=circleImg>
            <h3>{{ $t("july 8") }}</h3>
            <div class="optional">(optional)</div>
            <div class="day-title">{{ $t("july 8 summary") }}</div>
        </span>

        <img class="icon-img" :src=iconBus>
        <span class="rectangle-handdrawn" v-on:click="scrollTo('july9')">
            <img class="step-img step-circle" :src=circleImg>
            <h3>{{ $t("july 9") }}</h3>
            <div class="optional">(optional)</div>
            <div class="day-title">{{ $t("july 9 summary") }}</div>
        </span>

        <img class="icon-img" :src=iconRings>
        <span class="rectangle-handdrawn main-rectangle" v-on:click="scrollTo('july10')">
            <img class="step-img step-star" :src=starImg>
            <h3>{{ $t("july 10") }}</h3>
            <div class="day-title">{{ $t("july 10 summary") }}</div>
        </span>

        <img class="icon-img" :src=iconQuinta>
        <span class="rectangle-handdrawn" v-on:click="scrollTo('july11')">
            <img class="step-img step-circle" :src=circleImg>
            <h3>{{ $t("july 11") }}</h3>
            <div class="day-title">{{ $t("july 11 summary") }}</div>
        </span>

        <img class="icon-img" :src=iconPorto>
        <span class="rectangle-handdrawn" v-on:click="scrollTo('july12')">
            <img class="step-img step-circle" :src=circleImg>
            <h3>{{ $t("july 12") }}</h3>
            <div class="optional">(optional)</div>
            <div class="day-title">{{ $t("july 12 summary") }}</div>
        </span>
    </div>

</template>

<script>
import circleImg from '../../assets/Handdrawn_Circle_Filled.png'
import starImg from '../../assets/Handdrawn_Star.png'
import iconPorto from '../../assets/Icon_Porto.png'
import iconBus from '../../assets/Icon_Bus.png'
import iconRings from '../../assets/Icon_Rings.png'
import iconQuinta from '../../assets/Icon_Quinta.png'

export default {
    data() {
        return {
            circleImg,
            circleSize: 30,
            starImg,
            starSize: 50,
            iconPorto,
            iconBus,
            iconRings,
            iconQuinta,
        }
    },
    methods: {
        scrollTo(id) {
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
        }
    }
}
</script>

<style scoped>
.timeline-grid {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 1rem;
    align-items: center;
    position: relative;
    width: calc(100% - 4rem);  /* because margin is not working */
    padding-bottom: 2rem;
}
/* Computer */
@media (min-width: 768px) {
    .timeline-grid {
        width: var(--computer-width);
    }
}

.rectangle-handdrawn {
    --rectangle-color: #1772b872;
    border: 3px solid var(--rectangle-color);
    box-sizing: border-box;
    border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
    text-align: center;
    padding: 12px 8px;
    position: relative;
    display: flex;
    flex-direction: column;
    width: 100%;
    cursor: pointer;
}
.main-rectangle {
    font-weight: 700;
    box-shadow: 0px 0px 6px #ffcf00a8;

}
.step-img {
    display: block;
    margin: auto;
    z-index: 10;
    position: absolute;
    left: 0%;
    top: 0%;
    transform: translateX(-50%) translateY(-50%);
}
.step-circle {
    width: var(--size-timeline-circle)
}
.step-star {
    width: var(--size-timeline-star);
}
.icon-img {
    --size-timeline-icon: 70px;
    width: var(--size-timeline-icon);
    opacity: 50%;
}
h1 {
    font-family: var(--main-font);
    font-weight: 700;
    font-size: x-large;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
    padding-top: 1rem;
    padding-bottom: 1.5rem;
}
.header-img {
    width: var(--size-timeline-star);
    opacity: 50%;
}
h3 {
    margin: 0;
    padding: 0;
    font-weight: 700;
    font-size: medium;
    color: var(--title-color);
}
span {
    font-family: var(--main-font);
    font-weight: 400;
    color: var(--main-color);
    white-space: pre-line;
}
.optional {
    font-size: x-small;
    font-weight: 300;
    opacity: 50%;
    padding-top: 2px;
}
.day-title {
    padding-top: 4px;
}
</style>
