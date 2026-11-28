<template>
    <div class="schedule-container">

        <div id="july8">
            <day-header
                title="July 8th"
                subtitle="Welcome to Porto!"
                :photo1=imgPorto3
                :photo2=imgPorto4
                :optional=true
            />
            <span>
                Vous aimeriez ne pas prendre la route dès votre aterrisage ? <br>
                Tant mieux, nous avons déjà tout prévu ! <br>
                Nous vous accueilleront dans la ville magnifique de Porto pour, après une petite option tourisme,
                se retrouver tous au bord de la mer. <br>
                Un bon verre de bienvenue en fin d'après-midi !
            </span>
        </div>
        <img class="flowers-minor-transition" :src="flowersImg">

        <div id="july9">
            <day-header
                title="July 9th"
                subtitle="Arrival in Lugar da Pedra Alta"
                :photo1=imgPedraAlta1
                :photo2=imgPedraAlta8
                :optional=true
                :flip-rotation=true
            />
            <span>
                Après une matinée de repos, nous vous proposons de partir tous ensemble vers la Quinta en transport privatif.
                Nous comptons une route d'1h30. <br>
                <b>Information importante:</b> <br>
                Nous organisons un bus dans l'après-midi pour vous y emmener tous ensembles. <br>
                Vous pouvez bien sûr louer une voiture si vous le préférez, ou si vous atterrissez tard vendredi.
                <br>
                <br>
                <b>N'oubliez pas de réserver un hotel autour de la Quinta !</b> <br>
                Nous vous avons préparé une belle sélection <a href="#tips">juste ici</a>
            </span>
        </div>
        <img class="flowers-minor-transition" :src="flowersImg">

        <div id="july10">
            <day-header
                title="July 10th"
                subtitle="The Ceremony"
                :photo1=imgPedraAlta6
                :photo2=imgPedraAlta7
            />
            <span>
                <b>LE JOUR J</b>, le moment tant attendu, le summum de ce weekend. <br>
                Bref, le moment ou nous allons nous dire oui ! <br>
                Nous vous donnons rendez-vous dans l'après midi pour notre cérémonie. <br>
                S'en suivra un vin d'honneur, un dîner, et une soirée !
            </span>
        </div>
        <img class="flowers-minor-transition" :src="flowersImg">

        <div id="july11">
            <day-header
                title="July 11th"
                subtitle="The Day After"
                :photo1=imgPedraAlta2
                :photo2=imgPedraAlta3
                :flip-rotation=true
            />
            <span>
                Se dire au revoir sera difficile. <br>
                Se dire au revoir avec un Brunch à côté de piscine, ça sera moins difficile ! <br><br>
                Rendez-vous donc en fin de matinée pour partager les derniers moments de ce week-end tous ensemble ! <br>
                Plus tard dans l'après-midi, nous prendrons la route tous en ensemble pour revenir à Porto.
            </span>
        </div>
        <img class="flowers-minor-transition" :src="flowersImg">

        <div id="july12">
            <day-header
                title="July 12th"
                subtitle="Chill day back in Porto"
                :photo1=imgPorto1
                :photo2=imgPorto2
                :optional=true
            />
            <span>
                Ce jour-là, que du simple. <br>
                Ce sera surtout beaucoup de repos, et profiter de Porto une dernière fois avant les départs !
            </span>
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
    mix-blend-mode: multiply;
}
.flowers-minor-transition {
    width: 90%;
    mix-blend-mode: multiply;
    opacity: 40%;
    padding: 1rem 0;
}
</style>