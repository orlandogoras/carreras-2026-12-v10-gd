gdjs.Game_32OverCode = {};
gdjs.Game_32OverCode.localVariables = [];
gdjs.Game_32OverCode.idToCallbackMap = new Map();
gdjs.Game_32OverCode.GDpista1Objects1= [];
gdjs.Game_32OverCode.GDpista1Objects2= [];
gdjs.Game_32OverCode.GDpista2Objects1= [];
gdjs.Game_32OverCode.GDpista2Objects2= [];
gdjs.Game_32OverCode.GDplayerObjects1= [];
gdjs.Game_32OverCode.GDplayerObjects2= [];
gdjs.Game_32OverCode.GDadversarioObjects1= [];
gdjs.Game_32OverCode.GDadversarioObjects2= [];
gdjs.Game_32OverCode.GDTablero_9595Info_9595finalObjects1= [];
gdjs.Game_32OverCode.GDTablero_9595Info_9595finalObjects2= [];
gdjs.Game_32OverCode.GDtxt_9595puntajeObjects1= [];
gdjs.Game_32OverCode.GDtxt_9595puntajeObjects2= [];
gdjs.Game_32OverCode.GDtxt_9595monedasObjects1= [];
gdjs.Game_32OverCode.GDtxt_9595monedasObjects2= [];
gdjs.Game_32OverCode.GDtxt_9595nivelObjects1= [];
gdjs.Game_32OverCode.GDtxt_9595nivelObjects2= [];
gdjs.Game_32OverCode.GDtxt_9595tiempoObjects1= [];
gdjs.Game_32OverCode.GDtxt_9595tiempoObjects2= [];
gdjs.Game_32OverCode.GDbtn_9595reintentarObjects1= [];
gdjs.Game_32OverCode.GDbtn_9595reintentarObjects2= [];
gdjs.Game_32OverCode.GDbtn_9595inicioObjects1= [];
gdjs.Game_32OverCode.GDbtn_9595inicioObjects2= [];
gdjs.Game_32OverCode.GDbtn_9595salirObjects1= [];
gdjs.Game_32OverCode.GDbtn_9595salirObjects2= [];


gdjs.Game_32OverCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.Game_32OverCode.GDplayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("txt_monedas"), gdjs.Game_32OverCode.GDtxt_9595monedasObjects1);
gdjs.copyArray(runtimeScene.getObjects("txt_nivel"), gdjs.Game_32OverCode.GDtxt_9595nivelObjects1);
gdjs.copyArray(runtimeScene.getObjects("txt_puntaje"), gdjs.Game_32OverCode.GDtxt_9595puntajeObjects1);
gdjs.copyArray(runtimeScene.getObjects("txt_tiempo"), gdjs.Game_32OverCode.GDtxt_9595tiempoObjects1);
{for(var i = 0, len = gdjs.Game_32OverCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.Game_32OverCode.GDplayerObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
{for(var i = 0, len = gdjs.Game_32OverCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.Game_32OverCode.GDplayerObjects1[i].setAnimationFrame(runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber());
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(1.5);
}
{for(var i = 0, len = gdjs.Game_32OverCode.GDtxt_9595puntajeObjects1.length ;i < len;++i) {
    gdjs.Game_32OverCode.GDtxt_9595puntajeObjects1[i].setBBText("[shadow=black]" + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber()) + "[/shadow]");
}
}
{for(var i = 0, len = gdjs.Game_32OverCode.GDtxt_9595nivelObjects1.length ;i < len;++i) {
    gdjs.Game_32OverCode.GDtxt_9595nivelObjects1[i].setBBText("[shadow=black]" + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber()) + "[/shadow]");
}
}
{for(var i = 0, len = gdjs.Game_32OverCode.GDtxt_9595monedasObjects1.length ;i < len;++i) {
    gdjs.Game_32OverCode.GDtxt_9595monedasObjects1[i].setBBText("[shadow=black]" + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber()) + "[/shadow]");
}
}
{for(var i = 0, len = gdjs.Game_32OverCode.GDtxt_9595tiempoObjects1.length ;i < len;++i) {
    gdjs.Game_32OverCode.GDtxt_9595tiempoObjects1[i].setBBText("[shadow=black]" + gdjs.evtTools.string.strRepeat("0", Math.max(0, 2 - gdjs.evtTools.string.strLen(gdjs.evtTools.common.toString(Math.floor(runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() / 60))))) + gdjs.evtTools.common.toString(Math.floor(runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() / 60)) + ":" + gdjs.evtTools.string.strRepeat("0", Math.max(0, 2 - gdjs.evtTools.string.strLen(gdjs.evtTools.common.toString(gdjs.evtTools.common.mod(runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber(), 60))))) + gdjs.evtTools.common.toString(Math.floor(gdjs.evtTools.common.mod(runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber(), 60))) + "[/shadow]");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "tiempo_adversarios");
}
{gdjs.evtTools.sound.playSound(runtimeScene, "sonidos/game-over-38511.mp3", false, 100, 1);
}
}

}


};gdjs.Game_32OverCode.asyncCallback15035076 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Game_32OverCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Juego", false);
}
gdjs.Game_32OverCode.localVariables.length = 0;
}
gdjs.Game_32OverCode.idToCallbackMap.set(15035076, gdjs.Game_32OverCode.asyncCallback15035076);
gdjs.Game_32OverCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Game_32OverCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Game_32OverCode.asyncCallback15035076(runtimeScene, asyncObjectsList)), 15035076, asyncObjectsList);
}
}

}


};gdjs.Game_32OverCode.asyncCallback15035836 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Game_32OverCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Portada-inicio", false);
}
gdjs.Game_32OverCode.localVariables.length = 0;
}
gdjs.Game_32OverCode.idToCallbackMap.set(15035836, gdjs.Game_32OverCode.asyncCallback15035836);
gdjs.Game_32OverCode.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Game_32OverCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Game_32OverCode.asyncCallback15035836(runtimeScene, asyncObjectsList)), 15035836, asyncObjectsList);
}
}

}


};gdjs.Game_32OverCode.asyncCallback15036924 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Game_32OverCode.localVariables);
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
gdjs.Game_32OverCode.localVariables.length = 0;
}
gdjs.Game_32OverCode.idToCallbackMap.set(15036924, gdjs.Game_32OverCode.asyncCallback15036924);
gdjs.Game_32OverCode.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Game_32OverCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Game_32OverCode.asyncCallback15036924(runtimeScene, asyncObjectsList)), 15036924, asyncObjectsList);
}
}

}


};gdjs.Game_32OverCode.eventsList4 = function(runtimeScene) {

{


gdjs.Game_32OverCode.eventsList0(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("btn_reintentar"), gdjs.Game_32OverCode.GDbtn_9595reintentarObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32OverCode.GDbtn_9595reintentarObjects1.length;i<l;++i) {
    if ( gdjs.Game_32OverCode.GDbtn_9595reintentarObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32OverCode.GDbtn_9595reintentarObjects1[k] = gdjs.Game_32OverCode.GDbtn_9595reintentarObjects1[i];
        ++k;
    }
}
gdjs.Game_32OverCode.GDbtn_9595reintentarObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "boton.wav", false, 100, 1);
}

{ //Subevents
gdjs.Game_32OverCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_inicio"), gdjs.Game_32OverCode.GDbtn_9595inicioObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32OverCode.GDbtn_9595inicioObjects1.length;i<l;++i) {
    if ( gdjs.Game_32OverCode.GDbtn_9595inicioObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32OverCode.GDbtn_9595inicioObjects1[k] = gdjs.Game_32OverCode.GDbtn_9595inicioObjects1[i];
        ++k;
    }
}
gdjs.Game_32OverCode.GDbtn_9595inicioObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "boton.wav", false, 100, 1);
}

{ //Subevents
gdjs.Game_32OverCode.eventsList2(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_salir"), gdjs.Game_32OverCode.GDbtn_9595salirObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32OverCode.GDbtn_9595salirObjects1.length;i<l;++i) {
    if ( gdjs.Game_32OverCode.GDbtn_9595salirObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32OverCode.GDbtn_9595salirObjects1[k] = gdjs.Game_32OverCode.GDbtn_9595salirObjects1[i];
        ++k;
    }
}
gdjs.Game_32OverCode.GDbtn_9595salirObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "boton.wav", false, 100, 1);
}

{ //Subevents
gdjs.Game_32OverCode.eventsList3(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Game_32OverCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game_32OverCode.GDpista1Objects1.length = 0;
gdjs.Game_32OverCode.GDpista1Objects2.length = 0;
gdjs.Game_32OverCode.GDpista2Objects1.length = 0;
gdjs.Game_32OverCode.GDpista2Objects2.length = 0;
gdjs.Game_32OverCode.GDplayerObjects1.length = 0;
gdjs.Game_32OverCode.GDplayerObjects2.length = 0;
gdjs.Game_32OverCode.GDadversarioObjects1.length = 0;
gdjs.Game_32OverCode.GDadversarioObjects2.length = 0;
gdjs.Game_32OverCode.GDTablero_9595Info_9595finalObjects1.length = 0;
gdjs.Game_32OverCode.GDTablero_9595Info_9595finalObjects2.length = 0;
gdjs.Game_32OverCode.GDtxt_9595puntajeObjects1.length = 0;
gdjs.Game_32OverCode.GDtxt_9595puntajeObjects2.length = 0;
gdjs.Game_32OverCode.GDtxt_9595monedasObjects1.length = 0;
gdjs.Game_32OverCode.GDtxt_9595monedasObjects2.length = 0;
gdjs.Game_32OverCode.GDtxt_9595nivelObjects1.length = 0;
gdjs.Game_32OverCode.GDtxt_9595nivelObjects2.length = 0;
gdjs.Game_32OverCode.GDtxt_9595tiempoObjects1.length = 0;
gdjs.Game_32OverCode.GDtxt_9595tiempoObjects2.length = 0;
gdjs.Game_32OverCode.GDbtn_9595reintentarObjects1.length = 0;
gdjs.Game_32OverCode.GDbtn_9595reintentarObjects2.length = 0;
gdjs.Game_32OverCode.GDbtn_9595inicioObjects1.length = 0;
gdjs.Game_32OverCode.GDbtn_9595inicioObjects2.length = 0;
gdjs.Game_32OverCode.GDbtn_9595salirObjects1.length = 0;
gdjs.Game_32OverCode.GDbtn_9595salirObjects2.length = 0;

gdjs.Game_32OverCode.eventsList4(runtimeScene);
gdjs.Game_32OverCode.GDpista1Objects1.length = 0;
gdjs.Game_32OverCode.GDpista1Objects2.length = 0;
gdjs.Game_32OverCode.GDpista2Objects1.length = 0;
gdjs.Game_32OverCode.GDpista2Objects2.length = 0;
gdjs.Game_32OverCode.GDplayerObjects1.length = 0;
gdjs.Game_32OverCode.GDplayerObjects2.length = 0;
gdjs.Game_32OverCode.GDadversarioObjects1.length = 0;
gdjs.Game_32OverCode.GDadversarioObjects2.length = 0;
gdjs.Game_32OverCode.GDTablero_9595Info_9595finalObjects1.length = 0;
gdjs.Game_32OverCode.GDTablero_9595Info_9595finalObjects2.length = 0;
gdjs.Game_32OverCode.GDtxt_9595puntajeObjects1.length = 0;
gdjs.Game_32OverCode.GDtxt_9595puntajeObjects2.length = 0;
gdjs.Game_32OverCode.GDtxt_9595monedasObjects1.length = 0;
gdjs.Game_32OverCode.GDtxt_9595monedasObjects2.length = 0;
gdjs.Game_32OverCode.GDtxt_9595nivelObjects1.length = 0;
gdjs.Game_32OverCode.GDtxt_9595nivelObjects2.length = 0;
gdjs.Game_32OverCode.GDtxt_9595tiempoObjects1.length = 0;
gdjs.Game_32OverCode.GDtxt_9595tiempoObjects2.length = 0;
gdjs.Game_32OverCode.GDbtn_9595reintentarObjects1.length = 0;
gdjs.Game_32OverCode.GDbtn_9595reintentarObjects2.length = 0;
gdjs.Game_32OverCode.GDbtn_9595inicioObjects1.length = 0;
gdjs.Game_32OverCode.GDbtn_9595inicioObjects2.length = 0;
gdjs.Game_32OverCode.GDbtn_9595salirObjects1.length = 0;
gdjs.Game_32OverCode.GDbtn_9595salirObjects2.length = 0;


return;

}

gdjs['Game_32OverCode'] = gdjs.Game_32OverCode;
