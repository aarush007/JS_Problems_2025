class MyPromise {
    constructor(executor) {
        this.state = 'pending';
        this.value = undefined;
        this.handlers = []; // Queue of callback functions waiting to be executed when the promise is resolved or rejected

        const resolve = (value) => {
            if (this.state !== 'pending') return;

            this.state = 'fulfilled';
            this.value = value;

            this.handlers.forEach((handler) => queueMicrotask(handler));
        }

        const reject = (reason) => {
            if (this.state !== 'pending') return;

            this.state = 'rejected';
            this.value = reason;

            this.handlers.forEach((handler) => queueMicrotask(handler));
        }

        try {
            executor(resolve, reject);
        } catch (error) {
            reject(error);
        }
    }

    then(onFullfilled, onRejected) {
        return new MyPromise((resolve, reject) => {
            const handler = () => {
                try {
                    if (this.state === 'fulfilled') {
                        if (typeof onFullfilled === 'function') {
                            resolve(onFullfilled(this.value));
                        } else {
                            resolve(this.value);
                        }
                    } else {
                        if (typeof onRejected === 'function') {
                            resolve(onRejected(this.value));
                        } else {
                            reject(this.value);
                        }
                    }
                } catch (error) {
                    reject(error);
                }
            }

            if (this.state === 'pending') {
                this.handlers.push(handler);
            } else {
                queueMicrotask(handler);
            }
        })
    }

    catch(onRejected) {
        return this.then(null, onRejected);
    }
}

const promise = new MyPromise((resolve, reject) => {
    setTimeout(() => {
        resolve('Hello Ashutosh');
    }, 2000);
})

promise.then((result) => console.log(result));
