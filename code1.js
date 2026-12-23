gdjs.InstruccionesCode = {};
gdjs.InstruccionesCode.localVariables = [];
gdjs.InstruccionesCode.idToCallbackMap = new Map();
gdjs.InstruccionesCode.GDbtn_9595jugarObjects1= [];
gdjs.InstruccionesCode.GDbtn_9595jugarObjects2= [];
gdjs.InstruccionesCode.GDinstruccionesObjects1= [];
gdjs.InstruccionesCode.GDinstruccionesObjects2= [];


gdjs.InstruccionesCode.asyncCallback14789628 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.InstruccionesCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Juego", false);
}
gdjs.InstruccionesCode.localVariables.length = 0;
}
gdjs.InstruccionesCode.idToCallbackMap.set(14789628, gdjs.InstruccionesCode.asyncCallback14789628);
gdjs.InstruccionesCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.InstruccionesCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.InstruccionesCode.asyncCallback14789628(runtimeScene, asyncObjectsList)), 14789628, asyncObjectsList);
}
}

}


};gdjs.InstruccionesCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("btn_jugar"), gdjs.InstruccionesCode.GDbtn_9595jugarObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InstruccionesCode.GDbtn_9595jugarObjects1.length;i<l;++i) {
    if ( gdjs.InstruccionesCode.GDbtn_9595jugarObjects1[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.InstruccionesCode.GDbtn_9595jugarObjects1[k] = gdjs.InstruccionesCode.GDbtn_9595jugarObjects1[i];
        ++k;
    }
}
gdjs.InstruccionesCode.GDbtn_9595jugarObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "boton.wav", false, 100, 1);
}

{ //Subevents
gdjs.InstruccionesCode.eventsList0(runtimeScene);} //End of subevents
}

}


};

gdjs.InstruccionesCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.InstruccionesCode.GDbtn_9595jugarObjects1.length = 0;
gdjs.InstruccionesCode.GDbtn_9595jugarObjects2.length = 0;
gdjs.InstruccionesCode.GDinstruccionesObjects1.length = 0;
gdjs.InstruccionesCode.GDinstruccionesObjects2.length = 0;

gdjs.InstruccionesCode.eventsList1(runtimeScene);
gdjs.InstruccionesCode.GDbtn_9595jugarObjects1.length = 0;
gdjs.InstruccionesCode.GDbtn_9595jugarObjects2.length = 0;
gdjs.InstruccionesCode.GDinstruccionesObjects1.length = 0;
gdjs.InstruccionesCode.GDinstruccionesObjects2.length = 0;


return;

}

gdjs['InstruccionesCode'] = gdjs.InstruccionesCode;
