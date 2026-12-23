gdjs.JuegoCode = {};
gdjs.JuegoCode.localVariables = [];
gdjs.JuegoCode.idToCallbackMap = new Map();
gdjs.JuegoCode.GDpista1Objects1= [];
gdjs.JuegoCode.GDpista1Objects2= [];
gdjs.JuegoCode.GDpista1Objects3= [];
gdjs.JuegoCode.GDpista2Objects1= [];
gdjs.JuegoCode.GDpista2Objects2= [];
gdjs.JuegoCode.GDpista2Objects3= [];
gdjs.JuegoCode.GDplayerObjects1= [];
gdjs.JuegoCode.GDplayerObjects2= [];
gdjs.JuegoCode.GDplayerObjects3= [];
gdjs.JuegoCode.GDadversarioObjects1= [];
gdjs.JuegoCode.GDadversarioObjects2= [];
gdjs.JuegoCode.GDadversarioObjects3= [];
gdjs.JuegoCode.GDtablero_9595infoObjects1= [];
gdjs.JuegoCode.GDtablero_9595infoObjects2= [];
gdjs.JuegoCode.GDtablero_9595infoObjects3= [];
gdjs.JuegoCode.GDtxt_9595puntajeObjects1= [];
gdjs.JuegoCode.GDtxt_9595puntajeObjects2= [];
gdjs.JuegoCode.GDtxt_9595puntajeObjects3= [];
gdjs.JuegoCode.GDbtn_9595playObjects1= [];
gdjs.JuegoCode.GDbtn_9595playObjects2= [];
gdjs.JuegoCode.GDbtn_9595playObjects3= [];
gdjs.JuegoCode.GDbtn_9595pausaObjects1= [];
gdjs.JuegoCode.GDbtn_9595pausaObjects2= [];
gdjs.JuegoCode.GDbtn_9595pausaObjects3= [];
gdjs.JuegoCode.GDfrente_9595playerObjects1= [];
gdjs.JuegoCode.GDfrente_9595playerObjects2= [];
gdjs.JuegoCode.GDfrente_9595playerObjects3= [];
gdjs.JuegoCode.GDtxt_9595vidasObjects1= [];
gdjs.JuegoCode.GDtxt_9595vidasObjects2= [];
gdjs.JuegoCode.GDtxt_9595vidasObjects3= [];
gdjs.JuegoCode.GDtxt_9595monedasObjects1= [];
gdjs.JuegoCode.GDtxt_9595monedasObjects2= [];
gdjs.JuegoCode.GDtxt_9595monedasObjects3= [];
gdjs.JuegoCode.GDtxt_9595nivelObjects1= [];
gdjs.JuegoCode.GDtxt_9595nivelObjects2= [];
gdjs.JuegoCode.GDtxt_9595nivelObjects3= [];
gdjs.JuegoCode.GDmonedaObjects1= [];
gdjs.JuegoCode.GDmonedaObjects2= [];
gdjs.JuegoCode.GDmonedaObjects3= [];
gdjs.JuegoCode.GDNewSpriteObjects1= [];
gdjs.JuegoCode.GDNewSpriteObjects2= [];
gdjs.JuegoCode.GDNewSpriteObjects3= [];
gdjs.JuegoCode.GDRedExplosionObjects1= [];
gdjs.JuegoCode.GDRedExplosionObjects2= [];
gdjs.JuegoCode.GDRedExplosionObjects3= [];
gdjs.JuegoCode.GDtxt_9595tiempoObjects1= [];
gdjs.JuegoCode.GDtxt_9595tiempoObjects2= [];
gdjs.JuegoCode.GDtxt_9595tiempoObjects3= [];
gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects1= [];
gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects2= [];
gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects3= [];
gdjs.JuegoCode.GDllegada_9595metaObjects1= [];
gdjs.JuegoCode.GDllegada_9595metaObjects2= [];
gdjs.JuegoCode.GDllegada_9595metaObjects3= [];
gdjs.JuegoCode.GDtxt_9595tvelocidadObjects1= [];
gdjs.JuegoCode.GDtxt_9595tvelocidadObjects2= [];
gdjs.JuegoCode.GDtxt_9595tvelocidadObjects3= [];
gdjs.JuegoCode.GDtxt_9595seg_9595pa_9595velocidadObjects1= [];
gdjs.JuegoCode.GDtxt_9595seg_9595pa_9595velocidadObjects2= [];
gdjs.JuegoCode.GDtxt_9595seg_9595pa_9595velocidadObjects3= [];
gdjs.JuegoCode.GDcaja_9595herramientasObjects1= [];
gdjs.JuegoCode.GDcaja_9595herramientasObjects2= [];
gdjs.JuegoCode.GDcaja_9595herramientasObjects3= [];
gdjs.JuegoCode.GDNewSprite2Objects1= [];
gdjs.JuegoCode.GDNewSprite2Objects2= [];
gdjs.JuegoCode.GDNewSprite2Objects3= [];
gdjs.JuegoCode.GDbtn_9595izqObjects1= [];
gdjs.JuegoCode.GDbtn_9595izqObjects2= [];
gdjs.JuegoCode.GDbtn_9595izqObjects3= [];
gdjs.JuegoCode.GDbtn_9595derObjects1= [];
gdjs.JuegoCode.GDbtn_9595derObjects2= [];
gdjs.JuegoCode.GDbtn_9595derObjects3= [];


gdjs.JuegoCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("pista1"), gdjs.JuegoCode.GDpista1Objects2);
gdjs.copyArray(runtimeScene.getObjects("pista2"), gdjs.JuegoCode.GDpista2Objects2);
{for(var i = 0, len = gdjs.JuegoCode.GDpista1Objects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDpista1Objects2[i].setY((gdjs.JuegoCode.GDpista1Objects2[i].getPointY("")) + runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDpista2Objects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDpista2Objects2[i].setY((gdjs.JuegoCode.GDpista2Objects2[i].getPointY("")) + runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("pista1"), gdjs.JuegoCode.GDpista1Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JuegoCode.GDpista1Objects2.length;i<l;++i) {
    if ( gdjs.JuegoCode.GDpista1Objects2[i].getY() >= 960 ) {
        isConditionTrue_0 = true;
        gdjs.JuegoCode.GDpista1Objects2[k] = gdjs.JuegoCode.GDpista1Objects2[i];
        ++k;
    }
}
gdjs.JuegoCode.GDpista1Objects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JuegoCode.GDpista1Objects2 */
gdjs.copyArray(runtimeScene.getObjects("pista2"), gdjs.JuegoCode.GDpista2Objects2);
{for(var i = 0, len = gdjs.JuegoCode.GDpista1Objects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDpista1Objects2[i].setY((( gdjs.JuegoCode.GDpista2Objects2.length === 0 ) ? 0 :gdjs.JuegoCode.GDpista2Objects2[0].getPointY("")) - 960);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("pista2"), gdjs.JuegoCode.GDpista2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JuegoCode.GDpista2Objects1.length;i<l;++i) {
    if ( gdjs.JuegoCode.GDpista2Objects1[i].getY() >= 960 ) {
        isConditionTrue_0 = true;
        gdjs.JuegoCode.GDpista2Objects1[k] = gdjs.JuegoCode.GDpista2Objects1[i];
        ++k;
    }
}
gdjs.JuegoCode.GDpista2Objects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("pista1"), gdjs.JuegoCode.GDpista1Objects1);
/* Reuse gdjs.JuegoCode.GDpista2Objects1 */
{for(var i = 0, len = gdjs.JuegoCode.GDpista2Objects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDpista2Objects1[i].setY((( gdjs.JuegoCode.GDpista1Objects1.length === 0 ) ? 0 :gdjs.JuegoCode.GDpista1Objects1[0].getPointY("")) - 960);
}
}
}

}


};gdjs.JuegoCode.eventsList1 = function(runtimeScene) {

};gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDadversarioObjects2Objects = Hashtable.newFrom({"adversario": gdjs.JuegoCode.GDadversarioObjects2});
gdjs.JuegoCode.eventsList2 = function(runtimeScene) {

{

/* Reuse gdjs.JuegoCode.GDadversarioObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JuegoCode.GDadversarioObjects2.length;i<l;++i) {
    if ( gdjs.JuegoCode.GDadversarioObjects2[i].getAnimationFrame() == runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.JuegoCode.GDadversarioObjects2[k] = gdjs.JuegoCode.GDadversarioObjects2[i];
        ++k;
    }
}
gdjs.JuegoCode.GDadversarioObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JuegoCode.GDadversarioObjects2 */
{for(var i = 0, len = gdjs.JuegoCode.GDadversarioObjects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDadversarioObjects2[i].setAnimationFrame(gdjs.evtTools.common.mod((gdjs.JuegoCode.GDadversarioObjects2[i].getAnimationFrame()) + 1, (gdjs.JuegoCode.GDadversarioObjects2[i].getAnimationFrameCount())));
}
}
}

}


};gdjs.JuegoCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "tiempo_adversarios") >= runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber();
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.JuegoCode.GDadversarioObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDadversarioObjects2Objects, gdjs.randomWithStep(135, 415, 90), -200, "adversarios");
}
{for(var i = 0, len = gdjs.JuegoCode.GDadversarioObjects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDadversarioObjects2[i].getBehavior("Animation").pauseAnimation();
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDadversarioObjects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDadversarioObjects2[i].getBehavior("Resizable").setSize(90, 170);
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDadversarioObjects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDadversarioObjects2[i].returnVariable(gdjs.JuegoCode.GDadversarioObjects2[i].getVariables().getFromIndex(0)).setNumber(gdjs.randomInRange(145, 165));
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDadversarioObjects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDadversarioObjects2[i].setAnimationFrame(gdjs.random((gdjs.JuegoCode.GDadversarioObjects2[i].getAnimationFrameCount())));
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "tiempo_adversarios");
}

{ //Subevents
gdjs.JuegoCode.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("adversario"), gdjs.JuegoCode.GDadversarioObjects2);
{for(var i = 0, len = gdjs.JuegoCode.GDadversarioObjects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDadversarioObjects2[i].setY(gdjs.JuegoCode.GDadversarioObjects2[i].getY() + ((runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() - gdjs.JuegoCode.GDadversarioObjects2[i].getVariables().getFromIndex(0).getAsNumber()) * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("adversario"), gdjs.JuegoCode.GDadversarioObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JuegoCode.GDadversarioObjects1.length;i<l;++i) {
    if ( gdjs.JuegoCode.GDadversarioObjects1[i].getY() > 1200 ) {
        isConditionTrue_0 = true;
        gdjs.JuegoCode.GDadversarioObjects1[k] = gdjs.JuegoCode.GDadversarioObjects1[i];
        ++k;
    }
}
gdjs.JuegoCode.GDadversarioObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JuegoCode.GDadversarioObjects1 */
{for(var i = 0, len = gdjs.JuegoCode.GDadversarioObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDadversarioObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDfrente_95959595playerObjects2Objects = Hashtable.newFrom({"frente_player": gdjs.JuegoCode.GDfrente_9595playerObjects2});
gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDadversarioObjects2Objects = Hashtable.newFrom({"adversario": gdjs.JuegoCode.GDadversarioObjects2});
gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDRedExplosionObjects2Objects = Hashtable.newFrom({"RedExplosion": gdjs.JuegoCode.GDRedExplosionObjects2});
gdjs.JuegoCode.asyncCallback14879636 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.JuegoCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game Over", false);
}
gdjs.JuegoCode.localVariables.length = 0;
}
gdjs.JuegoCode.idToCallbackMap.set(14879636, gdjs.JuegoCode.asyncCallback14879636);
gdjs.JuegoCode.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.JuegoCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.JuegoCode.asyncCallback14879636(runtimeScene, asyncObjectsList)), 14879636, asyncObjectsList);
}
}

}


};gdjs.JuegoCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("adversario"), gdjs.JuegoCode.GDadversarioObjects2);
gdjs.copyArray(runtimeScene.getObjects("frente_player"), gdjs.JuegoCode.GDfrente_9595playerObjects2);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.JuegoCode.GDplayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDfrente_95959595playerObjects2Objects, gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDadversarioObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JuegoCode.GDplayerObjects2.length;i<l;++i) {
    if ( !(gdjs.JuegoCode.GDplayerObjects2[i].getBehavior("Flash").IsFlashing(null)) ) {
        isConditionTrue_0 = true;
        gdjs.JuegoCode.GDplayerObjects2[k] = gdjs.JuegoCode.GDplayerObjects2[i];
        ++k;
    }
}
gdjs.JuegoCode.GDplayerObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.JuegoCode.GDadversarioObjects2 */
/* Reuse gdjs.JuegoCode.GDplayerObjects2 */
gdjs.JuegoCode.GDRedExplosionObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDRedExplosionObjects2Objects, (( gdjs.JuegoCode.GDadversarioObjects2.length === 0 ) ? 0 :gdjs.JuegoCode.GDadversarioObjects2[0].getPointX("")), (( gdjs.JuegoCode.GDadversarioObjects2.length === 0 ) ? 0 :gdjs.JuegoCode.GDadversarioObjects2[0].getPointY("")), "adversarios");
}
{for(var i = 0, len = gdjs.JuegoCode.GDadversarioObjects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDadversarioObjects2[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(6).sub(1);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "choque.wav", false, 100, 1);
}
{for(var i = 0, len = gdjs.JuegoCode.GDplayerObjects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDplayerObjects2[i].getBehavior("FlashColor").Flash(1, "208;2;27", null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() <= 0);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.JuegoCode.eventsList4(runtimeScene);} //End of subevents
}

}


};gdjs.JuegoCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.sound.isMusicOnChannelPlaying(runtimeScene, 0));
if (isConditionTrue_0) {
{gdjs.evtTools.sound.continueMusicOnChannel(runtimeScene, 0);
}
}

}


};gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.JuegoCode.GDplayerObjects1});
gdjs.JuegoCode.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.JuegoCode.GDplayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JuegoCode.GDplayerObjects2.length;i<l;++i) {
    if ( gdjs.JuegoCode.GDplayerObjects2[i].getX() < 115 ) {
        isConditionTrue_0 = true;
        gdjs.JuegoCode.GDplayerObjects2[k] = gdjs.JuegoCode.GDplayerObjects2[i];
        ++k;
    }
}
gdjs.JuegoCode.GDplayerObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JuegoCode.GDplayerObjects2 */
{for(var i = 0, len = gdjs.JuegoCode.GDplayerObjects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDplayerObjects2[i].setX(115);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.JuegoCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JuegoCode.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.JuegoCode.GDplayerObjects1[i].getX() > 415 ) {
        isConditionTrue_0 = true;
        gdjs.JuegoCode.GDplayerObjects1[k] = gdjs.JuegoCode.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.JuegoCode.GDplayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JuegoCode.GDplayerObjects1 */
{for(var i = 0, len = gdjs.JuegoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDplayerObjects1[i].setX(415);
}
}
}

}


};gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDmonedaObjects2Objects = Hashtable.newFrom({"moneda": gdjs.JuegoCode.GDmonedaObjects2});
gdjs.JuegoCode.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "tiempo_monedas") >= 1.5;
}
if (isConditionTrue_0) {
gdjs.JuegoCode.GDmonedaObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDmonedaObjects2Objects, gdjs.randomWithStep(115, 415, 90), -200, "recolectables");
}
{for(var i = 0, len = gdjs.JuegoCode.GDmonedaObjects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDmonedaObjects2[i].getBehavior("Resizable").setSize(70, 70);
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDmonedaObjects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDmonedaObjects2[i].getBehavior("Animation").setAnimationIndex(gdjs.random(1));
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "tiempo_monedas");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("moneda"), gdjs.JuegoCode.GDmonedaObjects2);
{for(var i = 0, len = gdjs.JuegoCode.GDmonedaObjects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDmonedaObjects2[i].setY(gdjs.JuegoCode.GDmonedaObjects2[i].getY() + (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDmonedaObjects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDmonedaObjects2[i].rotate(90, runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("moneda"), gdjs.JuegoCode.GDmonedaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JuegoCode.GDmonedaObjects1.length;i<l;++i) {
    if ( gdjs.JuegoCode.GDmonedaObjects1[i].getY() >= 1200 ) {
        isConditionTrue_0 = true;
        gdjs.JuegoCode.GDmonedaObjects1[k] = gdjs.JuegoCode.GDmonedaObjects1[i];
        ++k;
    }
}
gdjs.JuegoCode.GDmonedaObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JuegoCode.GDmonedaObjects1 */
{for(var i = 0, len = gdjs.JuegoCode.GDmonedaObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDmonedaObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.JuegoCode.GDplayerObjects1});
gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDmonedaObjects1Objects = Hashtable.newFrom({"moneda": gdjs.JuegoCode.GDmonedaObjects1});
gdjs.JuegoCode.eventsList9 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.JuegoCode.GDmonedaObjects1, gdjs.JuegoCode.GDmonedaObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JuegoCode.GDmonedaObjects2.length;i<l;++i) {
    if ( gdjs.JuegoCode.GDmonedaObjects2[i].getBehavior("Animation").getAnimationName() == "moneda" ) {
        isConditionTrue_0 = true;
        gdjs.JuegoCode.GDmonedaObjects2[k] = gdjs.JuegoCode.GDmonedaObjects2[i];
        ++k;
    }
}
gdjs.JuegoCode.GDmonedaObjects2.length = k;
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(2).add(1);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "sonidos/si_moneda.mp3", false, 100, 1);
}
}

}


{

/* Reuse gdjs.JuegoCode.GDmonedaObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JuegoCode.GDmonedaObjects1.length;i<l;++i) {
    if ( gdjs.JuegoCode.GDmonedaObjects1[i].getBehavior("Animation").getAnimationName() == "estrella" ) {
        isConditionTrue_0 = true;
        gdjs.JuegoCode.GDmonedaObjects1[k] = gdjs.JuegoCode.GDmonedaObjects1[i];
        ++k;
    }
}
gdjs.JuegoCode.GDmonedaObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(2).add(5);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "sonidos/estrella.mp3", false, 100, 1);
}
}

}


};gdjs.JuegoCode.eventsList10 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("moneda"), gdjs.JuegoCode.GDmonedaObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.JuegoCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDplayerObjects1Objects, gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDmonedaObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.JuegoCode.GDmonedaObjects1 */
{for(var i = 0, len = gdjs.JuegoCode.GDmonedaObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDmonedaObjects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.JuegoCode.eventsList9(runtimeScene);} //End of subevents
}

}


};gdjs.JuegoCode.asyncCallback14909036 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.JuegoCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("letrero_nuevo_nivel"), gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects2);

{for(var i = 0, len = gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects2[i].hide();
}
}
gdjs.JuegoCode.localVariables.length = 0;
}
gdjs.JuegoCode.idToCallbackMap.set(14909036, gdjs.JuegoCode.asyncCallback14909036);
gdjs.JuegoCode.eventsList11 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.JuegoCode.localVariables);
for (const obj of gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects1) asyncObjectsList.addObject("letrero_nuevo_nivel", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.JuegoCode.asyncCallback14909036(runtimeScene, asyncObjectsList)), 14909036, asyncObjectsList);
}
}

}


};gdjs.JuegoCode.asyncCallback14911804 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.JuegoCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("letrero_nuevo_nivel"), gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects2);

{for(var i = 0, len = gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects2.length ;i < len;++i) {
    gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects2[i].hide();
}
}
gdjs.JuegoCode.localVariables.length = 0;
}
gdjs.JuegoCode.idToCallbackMap.set(14911804, gdjs.JuegoCode.asyncCallback14911804);
gdjs.JuegoCode.eventsList12 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.JuegoCode.localVariables);
for (const obj of gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects1) asyncObjectsList.addObject("letrero_nuevo_nivel", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.JuegoCode.asyncCallback14911804(runtimeScene, asyncObjectsList)), 14911804, asyncObjectsList);
}
}

}


};gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDadversarioObjects1Objects = Hashtable.newFrom({"adversario": gdjs.JuegoCode.GDadversarioObjects1});
gdjs.JuegoCode.eventsList13 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(3);
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(400);
}
{runtimeScene.getGame().getVariables().getFromIndex(5).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(12);
}
}

}


};gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDllegada_95959595metaObjects1Objects = Hashtable.newFrom({"llegada_meta": gdjs.JuegoCode.GDllegada_9595metaObjects1});
gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.JuegoCode.GDplayerObjects1});
gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDcaja_95959595herramientasObjects1Objects = Hashtable.newFrom({"caja_herramientas": gdjs.JuegoCode.GDcaja_9595herramientasObjects1});
gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDadversarioObjects1Objects = Hashtable.newFrom({"adversario": gdjs.JuegoCode.GDadversarioObjects1});
gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDbtn_95959595izqObjects1Objects = Hashtable.newFrom({"btn_izq": gdjs.JuegoCode.GDbtn_9595izqObjects1});
gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDbtn_95959595derObjects1Objects = Hashtable.newFrom({"btn_der": gdjs.JuegoCode.GDbtn_9595derObjects1});
gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDcaja_95959595herramientasObjects1Objects = Hashtable.newFrom({"caja_herramientas": gdjs.JuegoCode.GDcaja_9595herramientasObjects1});
gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDmonedaObjects1Objects = Hashtable.newFrom({"moneda": gdjs.JuegoCode.GDmonedaObjects1});
gdjs.JuegoCode.eventsList14 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("btn_pausa"), gdjs.JuegoCode.GDbtn_9595pausaObjects1);
gdjs.copyArray(runtimeScene.getObjects("frente_player"), gdjs.JuegoCode.GDfrente_9595playerObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.JuegoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.JuegoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDplayerObjects1[i].getBehavior("Animation").pauseAnimation();
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDplayerObjects1[i].setAnimationFrame(runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber());
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(1.5);
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(0);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "tiempo_adversarios");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "tiempo_puntaje");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "temporizador_segundos");
}
{for(var i = 0, len = gdjs.JuegoCode.GDbtn_9595pausaObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDbtn_9595pausaObjects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "tiempo_monedas");
}
{for(var i = 0, len = gdjs.JuegoCode.GDfrente_9595playerObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDfrente_9595playerObjects1[i].returnVariable(gdjs.JuegoCode.GDfrente_9595playerObjects1[i].getVariables().getFromIndex(0)).setNumber((gdjs.JuegoCode.GDfrente_9595playerObjects1[i].getPointY("")));
}
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "sonidos/musica/fondo_musical_01.wav", 0, true, 30, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(15).setNumber(runtimeScene.getScene().getVariables().getFromIndex(13).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(9).setNumber(runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber());
}
}

}


{


gdjs.JuegoCode.eventsList0(runtimeScene);
}


{


gdjs.JuegoCode.eventsList1(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.JuegoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.JuegoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDplayerObjects1[i].getBehavior("TopDownMovement").simulateLeftKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.JuegoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.JuegoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDplayerObjects1[i].getBehavior("TopDownMovement").simulateRightKey();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_izq"), gdjs.JuegoCode.GDbtn_9595izqObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JuegoCode.GDbtn_9595izqObjects1.length;i<l;++i) {
    if ( gdjs.JuegoCode.GDbtn_9595izqObjects1[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.JuegoCode.GDbtn_9595izqObjects1[k] = gdjs.JuegoCode.GDbtn_9595izqObjects1[i];
        ++k;
    }
}
gdjs.JuegoCode.GDbtn_9595izqObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.JuegoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.JuegoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDplayerObjects1[i].getBehavior("TopDownMovement").simulateLeftKey();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_der"), gdjs.JuegoCode.GDbtn_9595derObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JuegoCode.GDbtn_9595derObjects1.length;i<l;++i) {
    if ( gdjs.JuegoCode.GDbtn_9595derObjects1[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.JuegoCode.GDbtn_9595derObjects1[k] = gdjs.JuegoCode.GDbtn_9595derObjects1[i];
        ++k;
    }
}
gdjs.JuegoCode.GDbtn_9595derObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.JuegoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.JuegoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDplayerObjects1[i].getBehavior("TopDownMovement").simulateRightKey();
}
}
}

}


{


gdjs.JuegoCode.eventsList3(runtimeScene);
}


{


gdjs.JuegoCode.eventsList5(runtimeScene);
}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("txt_monedas"), gdjs.JuegoCode.GDtxt_9595monedasObjects1);
gdjs.copyArray(runtimeScene.getObjects("txt_nivel"), gdjs.JuegoCode.GDtxt_9595nivelObjects1);
gdjs.copyArray(runtimeScene.getObjects("txt_puntaje"), gdjs.JuegoCode.GDtxt_9595puntajeObjects1);
gdjs.copyArray(runtimeScene.getObjects("txt_tiempo"), gdjs.JuegoCode.GDtxt_9595tiempoObjects1);
gdjs.copyArray(runtimeScene.getObjects("txt_vidas"), gdjs.JuegoCode.GDtxt_9595vidasObjects1);
{for(var i = 0, len = gdjs.JuegoCode.GDtxt_9595puntajeObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDtxt_9595puntajeObjects1[i].setBBText("[shadow=black]" + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber()) + "[/shadow]");
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDtxt_9595vidasObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDtxt_9595vidasObjects1[i].setBBText("[shadow=black]" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber()) + "[/shadow]");
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDtxt_9595monedasObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDtxt_9595monedasObjects1[i].setBBText("[shadow=black]" + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber()) + "[/shadow]");
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDtxt_9595nivelObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDtxt_9595nivelObjects1[i].setBBText("[shadow=black] Nivel " + gdjs.evtTools.string.newLine() + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber()) + "[/shadow]");
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDtxt_9595tiempoObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDtxt_9595tiempoObjects1[i].setBBText("[shadow=black]" + runtimeScene.getGame().getVariables().getFromIndex(3).getAsString() + "[/shadow]");
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDtxt_9595tiempoObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDtxt_9595tiempoObjects1[i].setBBText("[shadow=black]" + gdjs.evtTools.string.strRepeat("0", Math.max(0, 2 - gdjs.evtTools.string.strLen(gdjs.evtTools.common.toString(Math.floor(runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() / 60))))) + gdjs.evtTools.common.toString(Math.floor(runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() / 60)) + ":" + gdjs.evtTools.string.strRepeat("0", Math.max(0, 2 - gdjs.evtTools.string.strLen(gdjs.evtTools.common.toString(gdjs.evtTools.common.mod(runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber(), 60))))) + gdjs.evtTools.common.toString(Math.floor(gdjs.evtTools.common.mod(runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber(), 60))) + "[/shadow]");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_play"), gdjs.JuegoCode.GDbtn_9595playObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JuegoCode.GDbtn_9595playObjects1.length;i<l;++i) {
    if ( gdjs.JuegoCode.GDbtn_9595playObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.JuegoCode.GDbtn_9595playObjects1[k] = gdjs.JuegoCode.GDbtn_9595playObjects1[i];
        ++k;
    }
}
gdjs.JuegoCode.GDbtn_9595playObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("btn_pausa"), gdjs.JuegoCode.GDbtn_9595pausaObjects1);
/* Reuse gdjs.JuegoCode.GDbtn_9595playObjects1 */
{runtimeScene.getScene().getVariables().getFromIndex(7).setBoolean(true);
}
{for(var i = 0, len = gdjs.JuegoCode.GDbtn_9595playObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDbtn_9595playObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDbtn_9595pausaObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDbtn_9595pausaObjects1[i].hide(false);
}
}

{ //Subevents
gdjs.JuegoCode.eventsList6(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_pausa"), gdjs.JuegoCode.GDbtn_9595pausaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JuegoCode.GDbtn_9595pausaObjects1.length;i<l;++i) {
    if ( gdjs.JuegoCode.GDbtn_9595pausaObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.JuegoCode.GDbtn_9595pausaObjects1[k] = gdjs.JuegoCode.GDbtn_9595pausaObjects1[i];
        ++k;
    }
}
gdjs.JuegoCode.GDbtn_9595pausaObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JuegoCode.GDbtn_9595pausaObjects1 */
gdjs.copyArray(runtimeScene.getObjects("btn_play"), gdjs.JuegoCode.GDbtn_9595playObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(7).setBoolean(false);
}
{for(var i = 0, len = gdjs.JuegoCode.GDbtn_9595playObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDbtn_9595playObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDbtn_9595pausaObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDbtn_9595pausaObjects1[i].hide();
}
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "tiempo_puntaje") >= 0.2;
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(1).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.sound.isMusicOnChannelPlaying(runtimeScene, 0));
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "sonidos/musica/fondo_musical_01.wav", 0, true, 30, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.sound.isSoundOnChannelPlaying(runtimeScene, 0));
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "02_car_engine_freesound_community-motor-loop-83480.mp3", 0, false, 70, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("adversario"), gdjs.JuegoCode.GDadversarioObjects1);
gdjs.copyArray(runtimeScene.getObjects("frente_player"), gdjs.JuegoCode.GDfrente_9595playerObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.JuegoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.JuegoCode.GDadversarioObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDadversarioObjects1[i].separateFromObjectsList(gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDplayerObjects1Objects, false);
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDfrente_9595playerObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDfrente_9595playerObjects1[i].setCenterXInScene((( gdjs.JuegoCode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.JuegoCode.GDplayerObjects1[0].getPointX("")));
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDplayerObjects1[i].setY(gdjs.JuegoCode.GDplayerObjects1[i].getVariables().getFromIndex(0).getAsNumber());
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDfrente_9595playerObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDfrente_9595playerObjects1[i].setPosition((( gdjs.JuegoCode.GDplayerObjects1.length === 0 ) ? 0 :gdjs.JuegoCode.GDplayerObjects1[0].getPointX("")),gdjs.JuegoCode.GDfrente_9595playerObjects1[i].getVariables().getFromIndex(0).getAsNumber());
}
}
}

}


{


gdjs.JuegoCode.eventsList7(runtimeScene);
}


{


gdjs.JuegoCode.eventsList8(runtimeScene);
}


{


gdjs.JuegoCode.eventsList10(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "temporizador_segundos") >= 1;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(3).add(1);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "temporizador_segundos");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber());
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("letrero_nuevo_nivel"), gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(10).add(runtimeScene.getScene().getVariables().getFromIndex(11).getAsNumber());
}
{gdjs.evtTools.sound.playSound(runtimeScene, "sonidos/nuevo_nivel_01.mp3", false, 100, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setBoolean(true);
}
{for(var i = 0, len = gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects1[i].getBehavior("Flash").Flash(1.5, null);
}
}

{ //Subevents
gdjs.JuegoCode.eventsList11(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber());
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("letrero_nuevo_nivel"), gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(8).add(runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber());
}
{gdjs.evtTools.sound.playSound(runtimeScene, "sonidos/nuevo_nivel_01.mp3", false, 100, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).setBoolean(true);
}
{for(var i = 0, len = gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects1[i].getBehavior("Flash").Flash(1.5, null);
}
}

{ //Subevents
gdjs.JuegoCode.eventsList12(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("adversario"), gdjs.JuegoCode.GDadversarioObjects1);
{for(var i = 0, len = gdjs.JuegoCode.GDadversarioObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDadversarioObjects1[i].separateFromObjectsList(gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDadversarioObjects1Objects, false);
}
}
}

}


{


gdjs.JuegoCode.eventsList13(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(12).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("pista1"), gdjs.JuegoCode.GDpista1Objects1);
gdjs.JuegoCode.GDllegada_9595metaObjects1.length = 0;

{runtimeScene.getScene().getVariables().getFromIndex(12).setBoolean(false);
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDllegada_95959595metaObjects1Objects, 0, -200, "meta");
}
{runtimeScene.getGame().getVariables().getFromIndex(4).add(1);
}
{for(var i = 0, len = gdjs.JuegoCode.GDllegada_9595metaObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDllegada_9595metaObjects1[i].getBehavior("Resizable").setSize(540, 187);
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDpista1Objects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDpista1Objects1[i].getBehavior("Animation").setAnimationIndex(gdjs.evtTools.common.mod((gdjs.JuegoCode.GDpista1Objects1[i].getAnimation()) + 1, 4));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("pista1"), gdjs.JuegoCode.GDpista1Objects1);
gdjs.copyArray(runtimeScene.getObjects("pista2"), gdjs.JuegoCode.GDpista2Objects1);
{for(var i = 0, len = gdjs.JuegoCode.GDpista2Objects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDpista2Objects1[i].getBehavior("Animation").setAnimationIndex((( gdjs.JuegoCode.GDpista1Objects1.length === 0 ) ? 0 :gdjs.JuegoCode.GDpista1Objects1[0].getAnimation()));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("llegada_meta"), gdjs.JuegoCode.GDllegada_9595metaObjects1);
{for(var i = 0, len = gdjs.JuegoCode.GDllegada_9595metaObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDllegada_9595metaObjects1[i].setY(gdjs.JuegoCode.GDllegada_9595metaObjects1[i].getY() + (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("llegada_meta"), gdjs.JuegoCode.GDllegada_9595metaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.JuegoCode.GDllegada_9595metaObjects1.length;i<l;++i) {
    if ( gdjs.JuegoCode.GDllegada_9595metaObjects1[i].getY() >= 1200 ) {
        isConditionTrue_0 = true;
        gdjs.JuegoCode.GDllegada_9595metaObjects1[k] = gdjs.JuegoCode.GDllegada_9595metaObjects1[i];
        ++k;
    }
}
gdjs.JuegoCode.GDllegada_9595metaObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.JuegoCode.GDllegada_9595metaObjects1 */
{for(var i = 0, len = gdjs.JuegoCode.GDllegada_9595metaObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDllegada_9595metaObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(14919884);
}
}
if (isConditionTrue_0) {
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("txt_seg_pa_velocidad"), gdjs.JuegoCode.GDtxt_9595seg_9595pa_9595velocidadObjects1);
gdjs.copyArray(runtimeScene.getObjects("txt_tvelocidad"), gdjs.JuegoCode.GDtxt_9595tvelocidadObjects1);
{for(var i = 0, len = gdjs.JuegoCode.GDtxt_9595tvelocidadObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDtxt_9595tvelocidadObjects1[i].setBBText(runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
{for(var i = 0, len = gdjs.JuegoCode.GDtxt_9595seg_9595pa_9595velocidadObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDtxt_9595seg_9595pa_9595velocidadObjects1[i].setBBText(runtimeScene.getScene().getVariables().getFromIndex(13).getAsString());
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(13).getAsNumber());
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(13).add(runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber());
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("caja_herramientas"), gdjs.JuegoCode.GDcaja_9595herramientasObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.JuegoCode.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDplayerObjects1Objects, gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDcaja_95959595herramientasObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.JuegoCode.GDcaja_9595herramientasObjects1 */
{for(var i = 0, len = gdjs.JuegoCode.GDcaja_9595herramientasObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDcaja_9595herramientasObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(6).add(1);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "sonidos/nueva_vida.mp3", false, 100, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("caja_herramientas"), gdjs.JuegoCode.GDcaja_9595herramientasObjects1);
{for(var i = 0, len = gdjs.JuegoCode.GDcaja_9595herramientasObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDcaja_9595herramientasObjects1[i].setY(gdjs.JuegoCode.GDcaja_9595herramientasObjects1[i].getY() + (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("adversario"), gdjs.JuegoCode.GDadversarioObjects1);
{for(var i = 0, len = gdjs.JuegoCode.GDadversarioObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDadversarioObjects1[i].separateFromObjectsList(gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDadversarioObjects1Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_izq"), gdjs.JuegoCode.GDbtn_9595izqObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDbtn_95959595izqObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.JuegoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.JuegoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDplayerObjects1[i].getBehavior("TopDownMovement").simulateLeftKey();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("btn_der"), gdjs.JuegoCode.GDbtn_9595derObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDbtn_95959595derObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.JuegoCode.GDplayerObjects1);
{for(var i = 0, len = gdjs.JuegoCode.GDplayerObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDplayerObjects1[i].getBehavior("TopDownMovement").simulateRightKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.common.mod(runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber(), 30) == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() > 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(14928284);
}
}
}
if (isConditionTrue_0) {
gdjs.JuegoCode.GDcaja_9595herramientasObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDcaja_95959595herramientasObjects1Objects, gdjs.randomWithStep(115, 415, 90), -200, "recolectables");
}
{for(var i = 0, len = gdjs.JuegoCode.GDcaja_9595herramientasObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDcaja_9595herramientasObjects1[i].getBehavior("Resizable").setSize(gdjs.JuegoCode.GDcaja_9595herramientasObjects1[i].getVariables().getFromIndex(0).getAsNumber(), gdjs.JuegoCode.GDcaja_9595herramientasObjects1[i].getVariables().getFromIndex(1).getAsNumber());
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("caja_herramientas"), gdjs.JuegoCode.GDcaja_9595herramientasObjects1);
gdjs.copyArray(runtimeScene.getObjects("moneda"), gdjs.JuegoCode.GDmonedaObjects1);
{for(var i = 0, len = gdjs.JuegoCode.GDcaja_9595herramientasObjects1.length ;i < len;++i) {
    gdjs.JuegoCode.GDcaja_9595herramientasObjects1[i].separateFromObjectsList(gdjs.JuegoCode.mapOfGDgdjs_9546JuegoCode_9546GDmonedaObjects1Objects, false);
}
}
}

}


};

gdjs.JuegoCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.JuegoCode.GDpista1Objects1.length = 0;
gdjs.JuegoCode.GDpista1Objects2.length = 0;
gdjs.JuegoCode.GDpista1Objects3.length = 0;
gdjs.JuegoCode.GDpista2Objects1.length = 0;
gdjs.JuegoCode.GDpista2Objects2.length = 0;
gdjs.JuegoCode.GDpista2Objects3.length = 0;
gdjs.JuegoCode.GDplayerObjects1.length = 0;
gdjs.JuegoCode.GDplayerObjects2.length = 0;
gdjs.JuegoCode.GDplayerObjects3.length = 0;
gdjs.JuegoCode.GDadversarioObjects1.length = 0;
gdjs.JuegoCode.GDadversarioObjects2.length = 0;
gdjs.JuegoCode.GDadversarioObjects3.length = 0;
gdjs.JuegoCode.GDtablero_9595infoObjects1.length = 0;
gdjs.JuegoCode.GDtablero_9595infoObjects2.length = 0;
gdjs.JuegoCode.GDtablero_9595infoObjects3.length = 0;
gdjs.JuegoCode.GDtxt_9595puntajeObjects1.length = 0;
gdjs.JuegoCode.GDtxt_9595puntajeObjects2.length = 0;
gdjs.JuegoCode.GDtxt_9595puntajeObjects3.length = 0;
gdjs.JuegoCode.GDbtn_9595playObjects1.length = 0;
gdjs.JuegoCode.GDbtn_9595playObjects2.length = 0;
gdjs.JuegoCode.GDbtn_9595playObjects3.length = 0;
gdjs.JuegoCode.GDbtn_9595pausaObjects1.length = 0;
gdjs.JuegoCode.GDbtn_9595pausaObjects2.length = 0;
gdjs.JuegoCode.GDbtn_9595pausaObjects3.length = 0;
gdjs.JuegoCode.GDfrente_9595playerObjects1.length = 0;
gdjs.JuegoCode.GDfrente_9595playerObjects2.length = 0;
gdjs.JuegoCode.GDfrente_9595playerObjects3.length = 0;
gdjs.JuegoCode.GDtxt_9595vidasObjects1.length = 0;
gdjs.JuegoCode.GDtxt_9595vidasObjects2.length = 0;
gdjs.JuegoCode.GDtxt_9595vidasObjects3.length = 0;
gdjs.JuegoCode.GDtxt_9595monedasObjects1.length = 0;
gdjs.JuegoCode.GDtxt_9595monedasObjects2.length = 0;
gdjs.JuegoCode.GDtxt_9595monedasObjects3.length = 0;
gdjs.JuegoCode.GDtxt_9595nivelObjects1.length = 0;
gdjs.JuegoCode.GDtxt_9595nivelObjects2.length = 0;
gdjs.JuegoCode.GDtxt_9595nivelObjects3.length = 0;
gdjs.JuegoCode.GDmonedaObjects1.length = 0;
gdjs.JuegoCode.GDmonedaObjects2.length = 0;
gdjs.JuegoCode.GDmonedaObjects3.length = 0;
gdjs.JuegoCode.GDNewSpriteObjects1.length = 0;
gdjs.JuegoCode.GDNewSpriteObjects2.length = 0;
gdjs.JuegoCode.GDNewSpriteObjects3.length = 0;
gdjs.JuegoCode.GDRedExplosionObjects1.length = 0;
gdjs.JuegoCode.GDRedExplosionObjects2.length = 0;
gdjs.JuegoCode.GDRedExplosionObjects3.length = 0;
gdjs.JuegoCode.GDtxt_9595tiempoObjects1.length = 0;
gdjs.JuegoCode.GDtxt_9595tiempoObjects2.length = 0;
gdjs.JuegoCode.GDtxt_9595tiempoObjects3.length = 0;
gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects1.length = 0;
gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects2.length = 0;
gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects3.length = 0;
gdjs.JuegoCode.GDllegada_9595metaObjects1.length = 0;
gdjs.JuegoCode.GDllegada_9595metaObjects2.length = 0;
gdjs.JuegoCode.GDllegada_9595metaObjects3.length = 0;
gdjs.JuegoCode.GDtxt_9595tvelocidadObjects1.length = 0;
gdjs.JuegoCode.GDtxt_9595tvelocidadObjects2.length = 0;
gdjs.JuegoCode.GDtxt_9595tvelocidadObjects3.length = 0;
gdjs.JuegoCode.GDtxt_9595seg_9595pa_9595velocidadObjects1.length = 0;
gdjs.JuegoCode.GDtxt_9595seg_9595pa_9595velocidadObjects2.length = 0;
gdjs.JuegoCode.GDtxt_9595seg_9595pa_9595velocidadObjects3.length = 0;
gdjs.JuegoCode.GDcaja_9595herramientasObjects1.length = 0;
gdjs.JuegoCode.GDcaja_9595herramientasObjects2.length = 0;
gdjs.JuegoCode.GDcaja_9595herramientasObjects3.length = 0;
gdjs.JuegoCode.GDNewSprite2Objects1.length = 0;
gdjs.JuegoCode.GDNewSprite2Objects2.length = 0;
gdjs.JuegoCode.GDNewSprite2Objects3.length = 0;
gdjs.JuegoCode.GDbtn_9595izqObjects1.length = 0;
gdjs.JuegoCode.GDbtn_9595izqObjects2.length = 0;
gdjs.JuegoCode.GDbtn_9595izqObjects3.length = 0;
gdjs.JuegoCode.GDbtn_9595derObjects1.length = 0;
gdjs.JuegoCode.GDbtn_9595derObjects2.length = 0;
gdjs.JuegoCode.GDbtn_9595derObjects3.length = 0;

gdjs.JuegoCode.eventsList14(runtimeScene);
gdjs.JuegoCode.GDpista1Objects1.length = 0;
gdjs.JuegoCode.GDpista1Objects2.length = 0;
gdjs.JuegoCode.GDpista1Objects3.length = 0;
gdjs.JuegoCode.GDpista2Objects1.length = 0;
gdjs.JuegoCode.GDpista2Objects2.length = 0;
gdjs.JuegoCode.GDpista2Objects3.length = 0;
gdjs.JuegoCode.GDplayerObjects1.length = 0;
gdjs.JuegoCode.GDplayerObjects2.length = 0;
gdjs.JuegoCode.GDplayerObjects3.length = 0;
gdjs.JuegoCode.GDadversarioObjects1.length = 0;
gdjs.JuegoCode.GDadversarioObjects2.length = 0;
gdjs.JuegoCode.GDadversarioObjects3.length = 0;
gdjs.JuegoCode.GDtablero_9595infoObjects1.length = 0;
gdjs.JuegoCode.GDtablero_9595infoObjects2.length = 0;
gdjs.JuegoCode.GDtablero_9595infoObjects3.length = 0;
gdjs.JuegoCode.GDtxt_9595puntajeObjects1.length = 0;
gdjs.JuegoCode.GDtxt_9595puntajeObjects2.length = 0;
gdjs.JuegoCode.GDtxt_9595puntajeObjects3.length = 0;
gdjs.JuegoCode.GDbtn_9595playObjects1.length = 0;
gdjs.JuegoCode.GDbtn_9595playObjects2.length = 0;
gdjs.JuegoCode.GDbtn_9595playObjects3.length = 0;
gdjs.JuegoCode.GDbtn_9595pausaObjects1.length = 0;
gdjs.JuegoCode.GDbtn_9595pausaObjects2.length = 0;
gdjs.JuegoCode.GDbtn_9595pausaObjects3.length = 0;
gdjs.JuegoCode.GDfrente_9595playerObjects1.length = 0;
gdjs.JuegoCode.GDfrente_9595playerObjects2.length = 0;
gdjs.JuegoCode.GDfrente_9595playerObjects3.length = 0;
gdjs.JuegoCode.GDtxt_9595vidasObjects1.length = 0;
gdjs.JuegoCode.GDtxt_9595vidasObjects2.length = 0;
gdjs.JuegoCode.GDtxt_9595vidasObjects3.length = 0;
gdjs.JuegoCode.GDtxt_9595monedasObjects1.length = 0;
gdjs.JuegoCode.GDtxt_9595monedasObjects2.length = 0;
gdjs.JuegoCode.GDtxt_9595monedasObjects3.length = 0;
gdjs.JuegoCode.GDtxt_9595nivelObjects1.length = 0;
gdjs.JuegoCode.GDtxt_9595nivelObjects2.length = 0;
gdjs.JuegoCode.GDtxt_9595nivelObjects3.length = 0;
gdjs.JuegoCode.GDmonedaObjects1.length = 0;
gdjs.JuegoCode.GDmonedaObjects2.length = 0;
gdjs.JuegoCode.GDmonedaObjects3.length = 0;
gdjs.JuegoCode.GDNewSpriteObjects1.length = 0;
gdjs.JuegoCode.GDNewSpriteObjects2.length = 0;
gdjs.JuegoCode.GDNewSpriteObjects3.length = 0;
gdjs.JuegoCode.GDRedExplosionObjects1.length = 0;
gdjs.JuegoCode.GDRedExplosionObjects2.length = 0;
gdjs.JuegoCode.GDRedExplosionObjects3.length = 0;
gdjs.JuegoCode.GDtxt_9595tiempoObjects1.length = 0;
gdjs.JuegoCode.GDtxt_9595tiempoObjects2.length = 0;
gdjs.JuegoCode.GDtxt_9595tiempoObjects3.length = 0;
gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects1.length = 0;
gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects2.length = 0;
gdjs.JuegoCode.GDletrero_9595nuevo_9595nivelObjects3.length = 0;
gdjs.JuegoCode.GDllegada_9595metaObjects1.length = 0;
gdjs.JuegoCode.GDllegada_9595metaObjects2.length = 0;
gdjs.JuegoCode.GDllegada_9595metaObjects3.length = 0;
gdjs.JuegoCode.GDtxt_9595tvelocidadObjects1.length = 0;
gdjs.JuegoCode.GDtxt_9595tvelocidadObjects2.length = 0;
gdjs.JuegoCode.GDtxt_9595tvelocidadObjects3.length = 0;
gdjs.JuegoCode.GDtxt_9595seg_9595pa_9595velocidadObjects1.length = 0;
gdjs.JuegoCode.GDtxt_9595seg_9595pa_9595velocidadObjects2.length = 0;
gdjs.JuegoCode.GDtxt_9595seg_9595pa_9595velocidadObjects3.length = 0;
gdjs.JuegoCode.GDcaja_9595herramientasObjects1.length = 0;
gdjs.JuegoCode.GDcaja_9595herramientasObjects2.length = 0;
gdjs.JuegoCode.GDcaja_9595herramientasObjects3.length = 0;
gdjs.JuegoCode.GDNewSprite2Objects1.length = 0;
gdjs.JuegoCode.GDNewSprite2Objects2.length = 0;
gdjs.JuegoCode.GDNewSprite2Objects3.length = 0;
gdjs.JuegoCode.GDbtn_9595izqObjects1.length = 0;
gdjs.JuegoCode.GDbtn_9595izqObjects2.length = 0;
gdjs.JuegoCode.GDbtn_9595izqObjects3.length = 0;
gdjs.JuegoCode.GDbtn_9595derObjects1.length = 0;
gdjs.JuegoCode.GDbtn_9595derObjects2.length = 0;
gdjs.JuegoCode.GDbtn_9595derObjects3.length = 0;


return;

}

gdjs['JuegoCode'] = gdjs.JuegoCode;
