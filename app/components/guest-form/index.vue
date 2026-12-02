<template>
    <div class="torn-paper-grandparent">
        <svg width="0" height="0" class="svg-filter">
            <filter id="torn-edge-container">
                <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" xChannelSelector="R" yChannelSelector="G" />
            </filter>
        </svg>

        <div class="torn-paper-container">
            <div class="tape tape-top-left"></div>
            <div class="tape tape-top-right"></div>
            <div class="tape tape-bottom-left"></div>
            <div class="tape tape-bottom-right"></div>

            <div class="torn-paper-background"></div>
            <div class="notebook-red-line"></div>
            <div class="notebook-blue-lines"></div>

            <!-- Everything happens here -->
            <div class="torn-paper-content">
                <h1>INVITATION</h1>
                <div class="label-and-text">
                    <form-label
                        class="form-question"
                        :label-text="$t('name')"
                        labelFor="answerName"
                        :has-error="answers.answerName.error"
                    />
                    <textarea
                        id="answerName"
                        v-on:input="answers.answerName.setError(false)"
                        v-model="answers.answerName.response"></textarea>
                </div>

                <div class="label-and-text">
                    <label class="form-question">{{$t('plus one')}}</label>
                    <div class="plus-ones-list">
                        <div class="plus-one" v-for="(_, index) in answers.answerPlusOnes.response" :key="index">
                            <textarea
                                class="plus-one-textarea"
                                :id="`plusOne${index}`"
                                :placeholder=getPlaceholderName(index)
                                :style="index > 0? 'margin-top: 1px;' : ''"
                                v-model="answers.answerPlusOnes.response[index]"></textarea>
                            <div
                                class="close-button"
                                v-show="index > 0"
                                v-on:click="removePlusOne(index)">X</div>
                        </div>
                    </div>
                    <div v-on:click="addPlusOne" class="rectangle add-plus-one">+ {{$t('extra plus one')}}</div>
                </div>

                <radio-choices
                    :labelText="$t('question arrival')"
                    :radio-options="[$t('july 8'), $t('july 9'), $t('july 10')]"
                    :has-error="answers.answerArrivalDate.error"
                    label-for="answerArrivalDate"
                    v-model="answers.answerArrivalDate.response"
                    @clear-error="answers.answerArrivalDate.setError(false)"
                />
                <radio-choices
                    :labelText="$t('porto before')"
                    :radio-options="[$t('yes'), $t('No')]"
                    :has-error="answers.answerPortoBefore.error"
                    label-for="answerPortoBefore"
                    v-model="answers.answerPortoBefore.response"
                    @clear-error="answers.answerPortoBefore.setError(false)"
                />

                <radio-choices
                    :labelText="$t('transport in')"
                    :radio-options="[$t('yes bus'), $t('no bus')]"
                    :has-error="answers.answerTransportIn.error"
                    label-for="answerTransportIn"
                    v-model="answers.answerTransportIn.response"
                    @clear-error="answers.answerTransportIn.setError(false)"
                />

                <radio-choices
                    :labelText="$t('question dinner')"
                    :radio-options="[$t('yes'), $t('No')]"
                    :has-error="answers.answerDinner.error"
                    label-for="answerDinner"
                    v-model="answers.answerDinner.response"
                    @clear-error="answers.answerDinner.setError(false)"
                />
                <radio-choices
                    :labelText="$t('question brunch')"
                    :radio-options="[$t('yes'), $t('No')]"
                    :has-error="answers.answerBrunch.error"
                    label-for="answerBrunch"
                    v-model="answers.answerBrunch.response"
                    @clear-error="answers.answerBrunch.setError(false)"
                />

                <radio-choices
                    :labelText="$t('transport out')"
                    :radio-options="[$t('yes bus'), $t('no bus')]"
                    :has-error="answers.answerTransportOut.error"
                    label-for="answerTransportOut"
                    v-model="answers.answerTransportOut.response"
                    @clear-error="answers.answerTransportOut.setError(false)"
                />

                <radio-choices
                    :labelText="$t('porto after')"
                    :radio-options="[$t('yes'), $t('No')]"
                    :has-error="answers.answerPortoAfter.error"
                    label-for="answerPortoAfter"
                    v-model="answers.answerPortoAfter.response"
                    @clear-error="answers.answerPortoAfter.setError(false)"
                />

                <div class="label-and-text">
                    <label class="form-question" for="additionalNotes">{{$t('additional notes')}}</label>
                    <textarea
                        id="additionalNotes"
                        class="additional-notes"
                        v-on:input="adjustTextarea('additionalNotes')"
                        v-model="answers.additionalNotes.response"></textarea>
                </div>

                <hand-drawn-button
                    :button-text="getButtonText()"
                    :loading="sending"
                    :disabled="sent && success"
                    @click="onSubmit"
                    style="margin-bottom: 1rem;"
                />
            </div>
        </div>
    </div>
</template>

<script>
import emailjs from '@emailjs/browser'
import HandDrawnButton from './HandDrawnButton.vue';
import RadioChoices from './RadioChoices.vue';
import FormLabel from './FormLabel.vue';
import Answer from '../../Answer.js'

class FormAnswers {
    constructor() {
        this.answerName = new Answer();
        this.answerPlusOnes = new Answer(false, [""]);

        this.answerArrivalDate = new Answer();
        this.answerTransportIn = new Answer();
        this.answerTransportOut = new Answer();

        this.answerPortoBefore = new Answer();
        this.answerDinner = new Answer();
        this.answerBrunch = new Answer();
        this.answerPortoAfter = new Answer();

        this.additionalNotes = new Answer(false);
    }
}

export default {
    components: {
        HandDrawnButton,
        RadioChoices,
        FormLabel
    },
    setup() {
        const config = useRuntimeConfig()
        return { config }
    },
    data() {
      return {
        answers: new FormAnswers(),

        sending: false,
        sent: false,
        success: undefined,
        placeholderGuests: [
            "Cristiano Ronaldo",
            "Teddy Riner",
            "Taylor Swift",
            "Sylvester Stallone",
            "Jean-Claude Van Damme",
            "Arnold Schwarzenegger",
            "Kylian Mbappé",
            "Kim Jong-Un"
        ]
      }
    },
    beforeMount() {
    },
    methods: {
        getButtonText() {
            if (this.sent && this.success) { return this.$t("submit after"); }
            if (this.sending) { return this.$t("submit during"); }
            return this.$t("submit before");
        },
        async onSubmit() {
            let has_error = false
            for (let [_name, _answer] of Object.entries(this.answers)) {
                if (_answer.required && !_answer.response) {
                    _answer.setError(true)
                    has_error = true
                } else {
                    _answer.setError(false)
                }
            }
            if (has_error) {
                this.scrollToHighestError()
                return
            }

            let emailContent = this.createMessage()
            this.sending = true;
            emailjs.send(
                this.config.public.emailjsServiceId,
                this.config.public.emailjsTemplateId,
                {
                    subject: "WEDDING",
                    from_name: this.answers.answerName.response,
                    from_email: "Test email",
                    message: emailContent
                },
                this.config.public.emailjsPublicKey
            ).then((response) => {
                console.log('SUCCESS!', response.status, response.text);
                this.sending = false;
                this.sent = true;
                this.success = true;
            })
            .catch((error) => {
                console.error('FAILED...', error);
                this.sending = false;
                this.sent = true;
                this.success = false;
            });
        },
        createMessage() {
            let message = "Name: " + this.answers.answerName.response;
            message += "\nPlus ones: " + this.createPlusOnesString();

            message += "\n\nArrival date: " + this.answers.answerArrivalDate.response;
            message += "\nTransport from Porto to Quinta: " + this.answers.answerTransportIn.response;
            message += "\nTransport away from Quinta: " + this.answers.answerTransportOut.response;

            message += "\n\nPorto party: " + this.answers.answerPortoBefore.response;
            message += "\nDinner: " + this.answers.answerDinner.response;
            message += "\nBrunch: " + this.answers.answerBrunch.response;
            message += "\nPorto chill day: " + this.answers.answerPortoAfter.response;

            if (this.answers.additionalNotes.response) {
                message += "\n\nMessage:\n" + this.answers.additionalNotes.response
            }
            return message
        },
        createPlusOnesString() {
            let guestsText = "";
            for (let _plusOne of this.answers.answerPlusOnes.response) {
                if (_plusOne) {
                    if (guestsText.length > 0) {
                        guestsText += ", ";
                    }
                    guestsText += _plusOne;
                }
            }
            if (guestsText.length > 0) { return guestsText }
            return "none"
        },
        getPlaceholderName(index) {
            if (index < this.placeholderGuests.length) {
                console.log()
                return "ex: " + this.placeholderGuests[index]
            }
            return ""
        },
        addPlusOne() {
            this.answers.answerPlusOnes.response.push("")
        },
        removePlusOne(index) {
            this.answers.answerPlusOnes.response.splice(index, 1)
        },
        adjustTextarea(id) {
            const area = document.getElementById(id)
            area.style.height = 'auto';
            area.style.height = `${area.scrollHeight}px`;
        },
        scrollToHighestError() {
            const errorEls = Object.keys(this.answers)
                .filter(_name => this.answers[_name].error)
                .map(_name => document.getElementById(_name))
                .filter(Boolean)
            const topEl = errorEls.reduce((highest, el) =>
                el.getBoundingClientRect().top < highest.getBoundingClientRect().top ? el : highest
            , errorEls[0])
            if (topEl) topEl.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
    }
}
</script>

<style scoped>
.torn-paper-grandparent {
    display: inline-block;
    width: 100%;
}
/* Computer */
@media (min-width: 768px) {
    .torn-paper-grandparent {
        width: var(--computer-width);
    }
}

.torn-paper-container {
    position: relative;
    padding: 0;
    margin: 0 2rem;
    line-height: calc(var(--notebook-line-height) + 1px);
}

.torn-paper-background {
    position: absolute;
    inset: -4px;
    background-color: #faf8ef;
    filter: url(#torn-edge-container) drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.15));
    z-index: 0;
}

.notebook-red-line {
    position: absolute;
    inset: 0;
    background-image: linear-gradient(to right, transparent 40px, var(--notebook-red) 40px, var(--notebook-red) 42px, transparent 42px);
    background-position: -25px 0;
    z-index: 1;
    pointer-events: none;
}

.notebook-blue-lines {
    --lines-start-y: 40px;
    position: absolute;
    inset: 0;
    background-image: linear-gradient(transparent var(--notebook-line-height), var(--notebook-blue) var(--notebook-line-height));
    background-size: 100% calc(var(--notebook-line-height) + 1px);
    background-repeat: repeat;
    background-position: 0 var(--notebook-line-height);
    mask-image: linear-gradient(to bottom, transparent var(--lines-start-y), black var(--lines-start-y));
    -webkit-mask-image: linear-gradient(to bottom, transparent var(--lines-start-y), black var(--lines-start-y));
    z-index: 1;
    pointer-events: none;
    opacity: 50%;
}

.torn-paper-content {
    position: relative;
    z-index: 2;
    padding: 1px 10px 10px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    justify-content: center;

    font-family: var(--main-font);
    font-weight: 400;
    gap: calc(var(--notebook-line-height) + 0px);
}

.svg-filter {
    position: absolute;
    pointer-events: none;
}

h1 {
    font-family: var(--main-font);
    font-weight: 700;
    font-size: x-large;
    padding-top: calc(var(--notebook-line-height) + 1px);
    padding-bottom: 4px;
}

textarea {
    color: var(--main-color);;
    border: 2px solid darkgray;
    box-sizing: border-box;
    border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
    text-align: center;
    position: relative;
    display: flex;
    flex-direction: column;
    width: 100%;
    resize: none;
    height: calc(var(--notebook-line-height) + 1px);
    padding-top: 4px;
    font-size: large;
    background-color: rgba(0, 0, 0, 0.035);
}
textarea:focus {
    outline: none;
    border-color: var(--title-color);
}
label {
    font-size: medium;
}
.label-and-text {
    width: 100%;
}
.label-and-text:focus-within label {
    text-shadow: 0 0 0.6px currentColor
}
textarea::placeholder {
    color: rgba(0, 0, 0, 0.2);
    font-size: medium;
}
.plus-ones-list {
    display: flex;
    flex-direction: column;
}
.plus-one {
    display: flex;
    flex-direction: row;
    gap: 10px;
}
.additional-notes {
    min-height: calc(2 * (var(--notebook-line-height) + 1px));
    height: calc(var(--notebook-line-height) + 1px);
    overflow: hidden;
    line-height: calc(var(--notebook-line-height) + 1px);
    padding-top: 0;
    border-radius: 255px 10px 225px / 5px 225px 5px 255px;
    font-size: medium;
}
.plus-one-textarea {
    text-align: left;
    padding-left: 10px;
    height: calc(var(--notebook-line-height) - 1px);
    margin-bottom: 1px;
    padding-top: 3px;
}
.close-button {
    border-color: darkgray;
    cursor: pointer;
}
.add-plus-one {
    color: var(--title-color);
    border-color: var(--title-color);
    cursor: pointer;
    height: calc(var(--notebook-line-height) - 1px);
    width: fit-content;
    padding: 0px 14px;
    box-shadow: 2px 2px 0px var(--title-color);
    font-weight: 700;
    opacity: 80%;
    font-size: small;
}
</style>
