interface Sprite {
     name: string;
     type: string;

     update: () => void;
     checkCollisions: () => void;
     render: () => void;
}


class Bullet implements Sprite {
    public update;

    constructor( 
    public name: string,
    public type: string,
    // public update: () => void, --> DECLARED IN THE BODY
    public checkCollisions: () => void,
    public render: () => void,
    ){

        this.update = () => {
        console.log("update");
        }

        this.render = () => void {
        }

    };

    // What is the best practice for declaring functions in a class and why?
    public checkCollision = () => {
        console.log("update");
    }

}



