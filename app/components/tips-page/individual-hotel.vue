<template>
    <div class="hotel-container">
        <photo-frame
            :imgSrc=imgSrc
            :sizePx=sizePx
        />
        <a :href="url" target="_blank">{{hotelName}}</a>
    </div>
</template>

<script>
import PhotoFrame from '../PhotoFrame.vue';

export default {
    components: {
        PhotoFrame
    },
    props: {
        imgSrc: {type: String, required: true},
        hotelName: {type: String, required: true},
        url: {type: String, required: true}
    },
    data() {
        return {
            sizePx: 30
        }
    }
}
</script>

<style scoped>
.hotel-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    width: 100%;
    gap: 0.5rem;
    font-family: var(--main-font);
    font-weight: 400;
    font-size: x-small;
}
</style>
