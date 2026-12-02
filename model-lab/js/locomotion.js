import * as THREE from 'three';
import { ACTIONS } from '../../js/gestures.js';
export const SCALE=1/70, EYE_HEIGHT=1.60, HUMAN_HEIGHT=1.70;
export const SPAWN=new THREE.Vector3(0,0,5.5);
const UP=new THREE.Vector3(0,1,0);
export class Locomotion {
  constructor(rig){this.rig=rig;this.walkSpeed=.65;this.turnSpeed=30;this.forward=new THREE.Vector3(0,0,-1);this.before=new THREE.Vector3();this.after=new THREE.Vector3();this.direction=new THREE.Vector3();this.reset();}
  reset(){this.rig.position.copy(SPAWN);this.rig.rotation.set(0,0,0);this.forward.set(0,0,-1);}
  // pose is local tracking-space position + orientation, NOT scaled.
  step(action,dt,pose){
    if(!pose||!Number.isFinite(dt)||dt<=0)return {speed:0,turn:0};
    dt=Math.min(dt,.05);
    const {position,quaternion}=pose;
    this.direction.set(0,0,-1).applyQuaternion(quaternion).applyQuaternion(this.rig.quaternion);this.direction.y=0;
    if(this.direction.lengthSq()>1e-5)this.forward.copy(this.direction.normalize());
    if(action===ACTIONS.WALK){this.rig.position.addScaledVector(this.forward,this.walkSpeed*dt);return {speed:this.walkSpeed,turn:0};}
    if(action===ACTIONS.RIGHT||action===ACTIONS.LEFT){
      // Keep the actual tracked head at its current horizontal world position.
      // Otherwise turning an offset room-scale head would cause an orbit.
      const sign=action===ACTIONS.RIGHT?-1:1;
      this.before.copy(position).applyQuaternion(this.rig.quaternion);
      this.rig.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(UP,sign*THREE.MathUtils.degToRad(this.turnSpeed)*dt));
      this.after.copy(position).applyQuaternion(this.rig.quaternion);
      this.rig.position.x+=this.before.x-this.after.x;this.rig.position.z+=this.before.z-this.after.z;
      return {speed:0,turn:sign*this.turnSpeed};
    }
    return {speed:0,turn:0};
  }
}
