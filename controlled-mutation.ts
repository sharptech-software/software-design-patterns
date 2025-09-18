/**
 * This is a technique for ensuring an update is always dispatched after a mutation.
 */
class Model {

    private store: number[] = [];
    private doWhateverWeNeedToUpdate() { };

    public modifyStore( operation: (store: number[]) => void ) {
        operation(this.store);
        this.doWhateverWeNeedToUpdate();
    }
    
}


