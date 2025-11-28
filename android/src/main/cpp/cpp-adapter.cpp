#include <jni.h>
#include "homielab_reactnativepersistentstorageOnLoad.hpp"

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void*) {
  return margelo::nitro::homielab_reactnativepersistentstorage::initialize(vm);
}
