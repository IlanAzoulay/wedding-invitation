<template>
    <div class="welcome-container">
        <div class="photo-container">
            <photo-frame
                :imgSrc=couple2
                :sizePx=imageSizePx
                :rotation=-imageRotation
            />
            <photo-frame
                :imgSrc=couple1
                :sizePx=imageSizePx
                :rotation=imageRotation
            />
            <photo-frame
                :imgSrc=couple3
                :sizePx=imageSizePx
                :rotation=-imageRotation
            />
        </div>

        <div class="text-container">
            <h1>April &Ilan</h1>
            <h3>{{ $t("invite subtitle") }}</h3>
            <h2 v-html="$t('date')"></h2>
        </div>

        <div class="photo-container">
            <photo-frame
                :imgSrc=couple7
                :sizePx=imageSizePx
                :rotation=imageRotation
            />
            <photo-frame
                :imgSrc=couple4
                :sizePx=imageSizePx
                :rotation=-imageRotation
            />
            <photo-frame
                :imgSrc=couple6
                :sizePx=imageSizePx
                :rotation=imageRotation
            />
        </div>

        <scroll-arrows/>

        <div class="langs">
            <img class="lang-icon"
                :class="locale === 'fr' ? 'lang-chosen' : 'lang-unchosen'"
                :src="iconFr"
                @click="setLocale('fr')">
            <img
                class="lang-icon"
                :class="locale === 'en' ? 'lang-chosen' : 'lang-unchosen'"
                :src="iconUk"
                @click="setLocale('en')">
        </div>

    </div>
</template>

<script>
import PhotoFrame from '../PhotoFrame.vue';
import ScrollArrows from './ScrollArrows.vue';
import couple1 from '../../assets/Couple1.JPG';
import couple2 from '../../assets/Couple2.JPG';
import couple3 from '../../assets/Couple3.jpeg';
import couple4 from '../../assets/Couple4.png';
import couple5 from '../../assets/Couple5.png';
import couple6 from '../../assets/Couple6.png';
import couple7 from '../../assets/Couple7.png';

import iconFr from '../../assets/iconFR.png';
import iconUk from '../../assets/iconUK.png';

export default {
    components: {
        PhotoFrame,
        ScrollArrows
    },
    setup() {
        const { locale, setLocale } = useI18n();
        return { locale, setLocale };
    },
    data() {
        return {
            imageSizePx: 85,
            imageRotation: 5,
            couple1,
            couple2,
            couple3,
            couple4,
            couple5,
            couple6,
            couple7,
            iconFr,
            iconUk
        }
    }
}
</script>

<style scoped>
.welcome-container {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 4rem;
    position: relative;
}
.text-container {
    display: flex;
    flex-direction: column;
    padding: 2rem 0;
}
.photo-container {
    display: flex;
    flex-direction: row;
    gap: 2rem;
}
h1 {
    font-family: var(--script-font);
    text-align: center;
    font-size: 4.5rem;
    color: steelblue;
    opacity: 60%;
    margin-bottom: 0;
}
h2, h3 {
    font-family: var(--main-font);
    font-weight: 400;
}
h2 {
    font-size: large;
    padding-top: 4px;
}
h3 {
    font-size: small;
    margin-top: -1.5rem;
}
.langs {
    display: flex;
    flex-direction: row;
    position: absolute;
    top: 0;
    right: 1rem;
    gap: 0.75rem;
}
/* Computer */
@media (min-width: 768px) {
    .langs {
        right: calc(50% - 0.5 * var(--computer-width));
    }
}
.lang-icon {
    height: 3rem;
    cursor: pointer;
}
.lang-chosen {
    opacity: 85%;
}
.lang-unchosen {
    opacity: 40%;
}
</style>
