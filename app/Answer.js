export default class Answer {
    constructor(required = true, initialValue = undefined) {
        this.response = initialValue;
        this.error = false;
        this.required = required;
    }
    setError(error) {
        this.error = error
    }
    static copy() {
        let newCopy = new Answer()
        newCopy.response = this.response;
        newCopy.error = this.error;
        newCopy.required = this.required;
        return newCopy
    }
}
