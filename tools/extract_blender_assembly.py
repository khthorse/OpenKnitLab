import bpy
import json
import os
from mathutils import Matrix, Vector

def extract_scene_info():
    """Extract scene names and unit settings"""
    scene = bpy.context.scene
    return {
        "scene_name": scene.name,
        "unit_settings": {
            "system": scene.unit_settings.system,
            "system_rotation": scene.unit_settings.system_rotation,
            "scale_length": scene.unit_settings.scale_length,
            "use_separate": scene.unit_settings.use_separate
        }
    }

def extract_collection_hierarchy():
    """Extract collection hierarchy"""
    collections = {}
    
    # Simple approach: just list all collections and their objects
    for coll in bpy.data.collections:
        collections[coll.name] = {
            "name": coll.name,
            "objects": [obj.name for obj in coll.objects]
        }
    
    return collections

def extract_object_data(obj):
    """Extract detailed object data"""
    # Get object transformations
    local_matrix = obj.matrix_local.copy()
    world_matrix = obj.matrix_world.copy()
    
    # Extract location, rotation, scale
    location = list(obj.location)
    rotation = list(obj.rotation_euler)
    scale = list(obj.scale)
    
    # Get bounding box data
    if obj.type == 'MESH':
        # Local bounding box
        local_bbox = []
        for v in obj.bound_box:
            local_bbox.append(list(v))
        
        # World bounding box
        world_bbox = []
        for v in obj.bound_box:
            world_pos = world_matrix @ Vector(v)
            world_bbox.append(list(world_pos))
            
        mesh_data = {
            "vertex_count": len(obj.data.vertices),
            "edge_count": len(obj.data.edges),
            "polygon_count": len(obj.data.polygons)
        }
    else:
        local_bbox = None
        world_bbox = None
        mesh_data = None
    
    # Get object origin (corrected to use world-space translation)
    origin = list(obj.matrix_world.translation)
    
    # Get rotation mode and corresponding representation
    rotation_mode = obj.rotation_mode
    rotation_data = {
        "mode": rotation_mode,
        "euler": list(obj.rotation_euler) if rotation_mode in ('XYZ', 'XZY', 'YXZ', 'YZX', 'ZXY', 'ZYX') else None,
        "quaternion": list(obj.rotation_quaternion) if rotation_mode == 'QUATERNION' else None,
        "axis_angle": list(obj.rotation_axis_angle) if rotation_mode == 'AXIS_ANGLE' else None
    }
    
    # Get modifiers
    modifiers = []
    for mod in obj.modifiers:
        modifiers.append({
            "name": mod.name,
            "type": mod.type,
            "show_viewport": mod.show_viewport,
            "show_render": mod.show_render
        })
    
    # Get constraints
    constraints = []
    for con in obj.constraints:
        constraints.append({
            "name": con.name,
            "type": con.type,
            "enabled": con.enabled
        })
    
    # Get materials with safe handling
    materials = []
    if obj.data and hasattr(obj.data, 'materials'):
        if obj.data.materials:
            for mat in obj.data.materials:
                if mat:
                    materials.append(mat.name)
                else:
                    materials.append(None)
        else:
            materials = None
    else:
        materials = None
    
    # Get animation data
    animation_data = {
        "has_animation": obj.animation_data is not None,
        "action": obj.animation_data.action.name if obj.animation_data and obj.animation_data.action else None
    }
    
    # Get shared mesh data relationships with safe handling
    shared_mesh = None
    if obj.data and hasattr(obj.data, 'users'):
        if obj.data.users > 1:
            shared_mesh = {
                "name": obj.data.name,
                "user_count": obj.data.users
            }
    
    return {
        "name": obj.name,
        "type": obj.type,
        "parent": obj.parent.name if obj.parent else None,
        "location": location,
        "rotation": rotation,
        "scale": scale,
        "rotation_data": rotation_data,
        "local_matrix": [list(row) for row in local_matrix],
        "world_matrix": [list(row) for row in world_matrix],
        "origin": origin,
        "local_bbox": local_bbox,
        "world_bbox": world_bbox,
        "mesh_data": mesh_data,
        "materials": materials,
        "visibility": {
            "show_name": obj.show_name,
            "show_axis": obj.show_axis,
            "show_bounds": obj.show_bounds,
            "display_type": obj.display_type
        },
        "modifiers": modifiers,
        "constraints": constraints,
        "animation": animation_data,
        "shared_mesh": shared_mesh
    }

def extract_all_objects():
    """Extract data for all objects in the scene"""
    objects = []
    
    # Process all objects
    for obj in bpy.data.objects:
        objects.append(extract_object_data(obj))
        
    return objects

def extract_external_dependencies():
    """Extract external asset dependencies"""
    dependencies = {
        "images": [],
        "fonts": [],
        "libraries": [],
        "meshes": []
    }
    
    # Get images
    for img in bpy.data.images:
        dependencies["images"].append({
            "name": img.name,
            "filepath": img.filepath,
            "source": img.source
        })
    
    # Get fonts
    for font in bpy.data.fonts:
        dependencies["fonts"].append({
            "name": font.name,
            "filepath": font.filepath if hasattr(font, 'filepath') else None
        })
    
    # Get libraries
    for lib in bpy.data.libraries:
        dependencies["libraries"].append({
            "name": lib.name,
            "filepath": lib.filepath
        })
        
    # Get meshes (external)
    for mesh in bpy.data.meshes:
        if mesh.users > 1 and not mesh.is_updated:
            dependencies["meshes"].append({
                "name": mesh.name,
                "user_count": mesh.users
            })
    
    return dependencies

def main():
    """Main extraction function"""
    # Extract all data
    data = {
        "scene_info": extract_scene_info(),
        "collection_hierarchy": extract_collection_hierarchy(),
        "objects": extract_all_objects(),
        "external_dependencies": extract_external_dependencies()
    }
    
    # Write to JSON file
    output_path = "data/assembly.raw.json"
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    
    with open(output_path, 'w') as f:
        json.dump(data, f, indent=2)
    
    print(f"Extraction complete. Data saved to {output_path}")

if __name__ == "__main__":
    main()
