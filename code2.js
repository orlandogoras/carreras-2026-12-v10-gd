gdjs.SeleccionCode = {};
gdjs.SeleccionCode.localVariables = [];
gdjs.SeleccionCode.idToCallbackMap = new Map();
gdjs.SeleccionCode.GDpista1Objects1= [];
gdjs.SeleccionCode.GDpista1Objects2= [];
gdjs.SeleccionCode.GDpista1Objects3= [];
gdjs.SeleccionCode.GDpista2Objects1= [];
gdjs.SeleccionCode.GDpista2Objects2= [];
gdjs.SeleccionCode.GDpista2Objects3= [];
gdjs.SeleccionCode.GDplayerObjects1= [];
gdjs.SeleccionCode.GDplayerObjects2= [];
gdjs.SeleccionCode.GDplayerObjects3= [];
gdjs.SeleccionCode.GDbtn_9595seleccion_9595izquierdaObjects1= [];
gdjs.SeleccionCode.GDbtn_9595seleccion_9595izquierdaObjects2= [];
gdjs.SeleccionCode.GDbtn_9595seleccion_9595izquierdaObjects3= [];
gdjs.SeleccionCode.GDbtn_9595seleccion_9595derechaObjects1= [];
gdjs.SeleccionCode.GDbtn_9595seleccion_9595derechaObjects2= [];
gdjs.SeleccionCode.GDbtn_9595seleccion_9595derechaObjects3= [];
gdjs.SeleccionCode.GDbtn_9595procesarObjects1= [];
gdjs.SeleccionCode.GDbtn_9595procesarObjects2= [];
gdjs.SeleccionCode.GDbtn_9595procesarObjects3= [];
gdjs.SeleccionCode.GDGlossyCasualOrangeButtonObjects1= [];
gdjs.SeleccionCode.GDGlossyCasualOrangeButtonObjects2= [];
gdjs.SeleccionCode.GDGlossyCasualOrangeButtonObjects3= [];


gdjs.SeleccionCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.SeleccionCode.GDplayerObjects1, gdjs.SeleccionCode.GDplayerObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SeleccionCode.GDplayerObjects2.length;i<l;++i) {
    if ( gdjs.SeleccionCode.GDplayerObjects2[i].getAnimationFrame() == 0 ) {
        isConditionTrue_0 = true;
        gdjs.SeleccionCode.GDplayerObjects2[k] = gdjs.SeleccionCode.GDplayerObjects2[i];
        ++k;
    }
}
gdjs.SeleccionCode.GDplayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.SeleccionCode.GDplayerObjects2 */
{for(var i = 0, len = gdjs.SeleccionCode.GDplayerObjects2.length ;i < len;++i) {
    gdjs.SeleccionCode.GDplayerObjects2[i].setAnimationFrame((gdjs.SeleccionCode.GDplayerObjects2[i].getAnimationFrameCount()) - 1);
}
}
}

}


{

/* Reuse gdjs.SeleccionCode.GDplayerObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SeleccionCode.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.SeleccionCode.GDplayerObjects1[i].getAnimationFrame() > 0 ) {
        isConditionTrue_0 = true;
        gdjs.SeleccionCode.GDplayerObjects1[k] = gdjs.SeleccionCode.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.SeleccionCode.GDplayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.SeleccionCode.GDplayerObjects1 */
{for(var i = 0, len = gdjs.SeleccionCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.SeleccionCode.GDplayerObjects1[i].setAnimationFrame(gdjs.SeleccionCode.GDplayerObjects1[i].getAnimationFrame() - (1));
}
}
}

}


};gdjs.SeleccionCode.eventsList1 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{

gdjs.copyArray(gdjs.SeleccionCode.GDplayerObjects1, gdjs.SeleccionCode.GDplayerObjects2);


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SeleccionCode.GDplayerObjects2.length;i<l;++i) {
    if ( gdjs.SeleccionCode.GDplayerObjects2[i].getAnimationFrame() < (gdjs.SeleccionCode.GDplayerObjects2[i].getAnimationFrameCount()) - 1 ) {
        isConditionTrue_0 = true;
        gdjs.SeleccionCode.GDplayerObjects2[k] = gdjs.SeleccionCode.GDplayerObjects2[i];
        ++k;
    }
}
gdjs.SeleccionCode.GDplayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.SeleccionCode.GDplayerObjects2 */
{for(var i = 0, len = gdjs.SeleccionCode.GDplayerObjects2.length ;i < len;++i) {
    gdjs.SeleccionCode.GDplayerObjects2[i].setAnimationFrame(gdjs.SeleccionCode.GDplayerObjects2[i].getAnimationFrame() + (1));
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
/* Reuse gdjs.SeleccionCode.GDplayerObjects1 */
{for(var i = 0, len = gdjs.SeleccionCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.SeleccionCode.GDplayerObjects1[i].setAnimationFrame(0);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.SeleccionCode.asyncCallback14813892 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.SeleccionCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Juego", false);
}
gdjs.SeleccionCode.localVariables.length = 0;
}
gdjs.SeleccionCode.idToCallbackMap.set(14813892, gdjs.SeleccionCode.asyncCallback14813892);
gdjs.SeleccionCode.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.SeleccionCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1.2), (runtimeScene) => (gdjs.SeleccionCode.asyncCallback14813892(runtimeScene, asyncObjectsList)), 14813892, asyncObjectsList);
}
}

}


};gdjs.SeleccionCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.SeleccionCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.SeleccionCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.SeleccionCode.GDplayerObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_seleccion_izquierda"), gdjs.SeleccionCode.GDbtn_9595seleccion_9595izquierdaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SeleccionCode.GDbtn_9595seleccion_9595izquierdaObjects1.length;i<l;++i) {
    if ( gdjs.SeleccionCode.GDbtn_9595seleccion_9595izquierdaObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.SeleccionCode.GDbtn_9595seleccion_9595izquierdaObjects1[k] = gdjs.SeleccionCode.GDbtn_9595seleccion_9595izquierdaObjects1[i];
        ++k;
    }
}
gdjs.SeleccionCode.GDbtn_9595seleccion_9595izquierdaObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(14808204);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.SeleccionCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.SeleccionCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.SeleccionCode.GDplayerObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "boton.wav", false, 100, 1);
}

{ //Subevents
gdjs.SeleccionCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_seleccion_derecha"), gdjs.SeleccionCode.GDbtn_9595seleccion_9595derechaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SeleccionCode.GDbtn_9595seleccion_9595derechaObjects1.length;i<l;++i) {
    if ( gdjs.SeleccionCode.GDbtn_9595seleccion_9595derechaObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.SeleccionCode.GDbtn_9595seleccion_9595derechaObjects1[k] = gdjs.SeleccionCode.GDbtn_9595seleccion_9595derechaObjects1[i];
        ++k;
    }
}
gdjs.SeleccionCode.GDbtn_9595seleccion_9595derechaObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.SeleccionCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.SeleccionCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.SeleccionCode.GDplayerObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "boton.wav", false, 100, 1);
}

{ //Subevents
gdjs.SeleccionCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_procesar"), gdjs.SeleccionCode.GDbtn_9595procesarObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SeleccionCode.GDbtn_9595procesarObjects1.length;i<l;++i) {
    if ( gdjs.SeleccionCode.GDbtn_9595procesarObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.SeleccionCode.GDbtn_9595procesarObjects1[k] = gdjs.SeleccionCode.GDbtn_9595procesarObjects1[i];
        ++k;
    }
}
gdjs.SeleccionCode.GDbtn_9595procesarObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.SeleccionCode.GDplayerObjects1);
{gdjs.evtTools.sound.playSound(runtimeScene, "boton.wav", false, 100, 1);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber((( gdjs.SeleccionCode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.SeleccionCode.GDplayerObjects1[0].getAnimationFrame()));
}

{ //Subevents
gdjs.SeleccionCode.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.SeleccionCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.SeleccionCode.GDpista1Objects1.length = 0;
gdjs.SeleccionCode.GDpista1Objects2.length = 0;
gdjs.SeleccionCode.GDpista1Objects3.length = 0;
gdjs.SeleccionCode.GDpista2Objects1.length = 0;
gdjs.SeleccionCode.GDpista2Objects2.length = 0;
gdjs.SeleccionCode.GDpista2Objects3.length = 0;
gdjs.SeleccionCode.GDplayerObjects1.length = 0;
gdjs.SeleccionCode.GDplayerObjects2.length = 0;
gdjs.SeleccionCode.GDplayerObjects3.length = 0;
gdjs.SeleccionCode.GDbtn_9595seleccion_9595izquierdaObjects1.length = 0;
gdjs.SeleccionCode.GDbtn_9595seleccion_9595izquierdaObjects2.length = 0;
gdjs.SeleccionCode.GDbtn_9595seleccion_9595izquierdaObjects3.length = 0;
gdjs.SeleccionCode.GDbtn_9595seleccion_9595derechaObjects1.length = 0;
gdjs.SeleccionCode.GDbtn_9595seleccion_9595derechaObjects2.length = 0;
gdjs.SeleccionCode.GDbtn_9595seleccion_9595derechaObjects3.length = 0;
gdjs.SeleccionCode.GDbtn_9595procesarObjects1.length = 0;
gdjs.SeleccionCode.GDbtn_9595procesarObjects2.length = 0;
gdjs.SeleccionCode.GDbtn_9595procesarObjects3.length = 0;
gdjs.SeleccionCode.GDGlossyCasualOrangeButtonObjects1.length = 0;
gdjs.SeleccionCode.GDGlossyCasualOrangeButtonObjects2.length = 0;
gdjs.SeleccionCode.GDGlossyCasualOrangeButtonObjects3.length = 0;

gdjs.SeleccionCode.eventsList3(runtimeScene);
gdjs.SeleccionCode.GDpista1Objects1.length = 0;
gdjs.SeleccionCode.GDpista1Objects2.length = 0;
gdjs.SeleccionCode.GDpista1Objects3.length = 0;
gdjs.SeleccionCode.GDpista2Objects1.length = 0;
gdjs.SeleccionCode.GDpista2Objects2.length = 0;
gdjs.SeleccionCode.GDpista2Objects3.length = 0;
gdjs.SeleccionCode.GDplayerObjects1.length = 0;
gdjs.SeleccionCode.GDplayerObjects2.length = 0;
gdjs.SeleccionCode.GDplayerObjects3.length = 0;
gdjs.SeleccionCode.GDbtn_9595seleccion_9595izquierdaObjects1.length = 0;
gdjs.SeleccionCode.GDbtn_9595seleccion_9595izquierdaObjects2.length = 0;
gdjs.SeleccionCode.GDbtn_9595seleccion_9595izquierdaObjects3.length = 0;
gdjs.SeleccionCode.GDbtn_9595seleccion_9595derechaObjects1.length = 0;
gdjs.SeleccionCode.GDbtn_9595seleccion_9595derechaObjects2.length = 0;
gdjs.SeleccionCode.GDbtn_9595seleccion_9595derechaObjects3.length = 0;
gdjs.SeleccionCode.GDbtn_9595procesarObjects1.length = 0;
gdjs.SeleccionCode.GDbtn_9595procesarObjects2.length = 0;
gdjs.SeleccionCode.GDbtn_9595procesarObjects3.length = 0;
gdjs.SeleccionCode.GDGlossyCasualOrangeButtonObjects1.length = 0;
gdjs.SeleccionCode.GDGlossyCasualOrangeButtonObjects2.length = 0;
gdjs.SeleccionCode.GDGlossyCasualOrangeButtonObjects3.length = 0;


return;

}

gdjs['SeleccionCode'] = gdjs.SeleccionCode;
