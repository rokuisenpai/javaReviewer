interface Camera { void photo(); }
interface Player { void play(); }
class Phone implements Camera, Player { public void photo() { System.out.println("Photo"); } public void play() { System.out.println("Music"); } }
public class Example {
    public static void main(String[] args) {
        Phone p = new Phone(); p.photo(); p.play();
    }
}
