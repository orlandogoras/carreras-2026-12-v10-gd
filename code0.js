gdjs.Portada_45inicioCode = {};
gdjs.Portada_45inicioCode.localVariables = [];
gdjs.Portada_45inicioCode.idToCallbackMap = new Map();
gdjs.Portada_45inicioCode.GDportadaObjects1= [];
gdjs.Portada_45inicioCode.GDportadaObjects2= [];
gdjs.Portada_45inicioCode.GDbtn_9595jugarObjects1= [];
gdjs.Portada_45inicioCode.GDbtn_9595jugarObjects2= [];
gdjs.Portada_45inicioCode.GDbtn_9595instruccionesObjects1= [];
gdjs.Portada_45inicioCode.GDbtn_9595instruccionesObjects2= [];
gdjs.Portada_45inicioCode.GDbtn_9595salirObjects1= [];
gdjs.Portada_45inicioCode.GDbtn_9595salirObjects2= [];
gdjs.Portada_45inicioCode.GDbtn_9595prueba_9595playObjects1= [];
gdjs.Portada_45inicioCode.GDbtn_9595prueba_9595playObjects2= [];


gdjs.Portada_45inicioCode.asyncCallback14756180 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Portada_45inicioCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Juego", false);
}
gdjs.Portada_45inicioCode.localVariables.length = 0;
}
gdjs.Portada_45inicioCode.idToCallbackMap.set(14756180, gdjs.Portada_45inicioCode.asyncCallback14756180);
gdjs.Portada_45inicioCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Portada_45inicioCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Portada_45inicioCode.asyncCallback14756180(runtimeScene, asyncObjectsList)), 14756180, asyncObjectsList);
}
}

}


};gdjs.Portada_45inicioCode.asyncCallback14757460 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Portada_45inicioCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Instrucciones", false);
}
gdjs.Portada_45inicioCode.localVariables.length = 0;
}
gdjs.Portada_45inicioCode.idToCallbackMap.set(14757460, gdjs.Portada_45inicioCode.asyncCallback14757460);
gdjs.Portada_45inicioCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Portada_45inicioCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Portada_45inicioCode.asyncCallback14757460(runtimeScene, asyncObjectsList)), 14757460, asyncObjectsList);
}
}

}


};gdjs.Portada_45inicioCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("btn_jugar"), gdjs.Portada_45inicioCode.GDbtn_9595jugarObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Portada_45inicioCode.GDbtn_9595jugarObjects1.length;i<l;++i) {
    if ( gdjs.Portada_45inicioCode.GDbtn_9595jugarObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Portada_45inicioCode.GDbtn_9595jugarObjects1[k] = gdjs.Portada_45inicioCode.GDbtn_9595jugarObjects1[i];
        ++k;
    }
}
gdjs.Portada_45inicioCode.GDbtn_9595jugarObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "boton.wav", false, 100, 1);
}

{ //Subevents
gdjs.Portada_45inicioCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_instrucciones"), gdjs.Portada_45inicioCode.GDbtn_9595instruccionesObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Portada_45inicioCode.GDbtn_9595instruccionesObjects1.length;i<l;++i) {
    if ( gdjs.Portada_45inicioCode.GDbtn_9595instruccionesObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Portada_45inicioCode.GDbtn_9595instruccionesObjects1[k] = gdjs.Portada_45inicioCode.GDbtn_9595instruccionesObjects1[i];
        ++k;
    }
}
gdjs.Portada_45inicioCode.GDbtn_9595instruccionesObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "boton.wav", false, 100, 1);
}

{ //Subevents
gdjs.Portada_45inicioCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_prueba_play"), gdjs.Portada_45inicioCode.GDbtn_9595prueba_9595playObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Portada_45inicioCode.GDbtn_9595prueba_9595playObjects1.length;i<l;++i) {
    if ( gdjs.Portada_45inicioCode.GDbtn_9595prueba_9595playObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Portada_45inicioCode.GDbtn_9595prueba_9595playObjects1[k] = gdjs.Portada_45inicioCode.GDbtn_9595prueba_9595playObjects1[i];
        ++k;
    }
}
gdjs.Portada_45inicioCode.GDbtn_9595prueba_9595playObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Juego", false);
}
}

}


};

gdjs.Portada_45inicioCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Portada_45inicioCode.GDportadaObjects1.length = 0;
gdjs.Portada_45inicioCode.GDportadaObjects2.length = 0;
gdjs.Portada_45inicioCode.GDbtn_9595jugarObjects1.length = 0;
gdjs.Portada_45inicioCode.GDbtn_9595jugarObjects2.length = 0;
gdjs.Portada_45inicioCode.GDbtn_9595instruccionesObjects1.length = 0;
gdjs.Portada_45inicioCode.GDbtn_9595instruccionesObjects2.length = 0;
gdjs.Portada_45inicioCode.GDbtn_9595salirObjects1.length = 0;
gdjs.Portada_45inicioCode.GDbtn_9595salirObjects2.length = 0;
gdjs.Portada_45inicioCode.GDbtn_9595prueba_9595playObjects1.length = 0;
gdjs.Portada_45inicioCode.GDbtn_9595prueba_9595playObjects2.length = 0;

gdjs.Portada_45inicioCode.eventsList2(runtimeScene);
gdjs.Portada_45inicioCode.GDportadaObjects1.length = 0;
gdjs.Portada_45inicioCode.GDportadaObjects2.length = 0;
gdjs.Portada_45inicioCode.GDbtn_9595jugarObjects1.length = 0;
gdjs.Portada_45inicioCode.GDbtn_9595jugarObjects2.length = 0;
gdjs.Portada_45inicioCode.GDbtn_9595instruccionesObjects1.length = 0;
gdjs.Portada_45inicioCode.GDbtn_9595instruccionesObjects2.length = 0;
gdjs.Portada_45inicioCode.GDbtn_9595salirObjects1.length = 0;
gdjs.Portada_45inicioCode.GDbtn_9595salirObjects2.length = 0;
gdjs.Portada_45inicioCode.GDbtn_9595prueba_9595playObjects1.length = 0;
gdjs.Portada_45inicioCode.GDbtn_9595prueba_9595playObjects2.length = 0;


return;

}

gdjs['Portada_45inicioCode'] = gdjs.Portada_45inicioCode;
