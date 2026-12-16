var wms_layers = [];


        var lyr_ESRIGraylight_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (light)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_BatasAdministrasi_1 = new ol.format.GeoJSON();
var features_BatasAdministrasi_1 = format_BatasAdministrasi_1.readFeatures(json_BatasAdministrasi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasAdministrasi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdministrasi_1.addFeatures(features_BatasAdministrasi_1);
var lyr_BatasAdministrasi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdministrasi_1, 
                style: style_BatasAdministrasi_1,
                popuplayertitle: 'Batas Administrasi',
                interactive: true,
                title: '<img src="styles/legend/BatasAdministrasi_1.png" /> Batas Administrasi'
            });
var format_JalurLRT_2 = new ol.format.GeoJSON();
var features_JalurLRT_2 = format_JalurLRT_2.readFeatures(json_JalurLRT_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalurLRT_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalurLRT_2.addFeatures(features_JalurLRT_2);
var lyr_JalurLRT_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalurLRT_2, 
                style: style_JalurLRT_2,
                popuplayertitle: 'Jalur LRT',
                interactive: true,
                title: '<img src="styles/legend/JalurLRT_2.png" /> Jalur LRT'
            });
var format_JalurRel_3 = new ol.format.GeoJSON();
var features_JalurRel_3 = format_JalurRel_3.readFeatures(json_JalurRel_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalurRel_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalurRel_3.addFeatures(features_JalurRel_3);
var lyr_JalurRel_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalurRel_3, 
                style: style_JalurRel_3,
                popuplayertitle: 'Jalur Rel',
                interactive: true,
    title: 'Jalur Rel<br />\
    <img src="styles/legend/JalurRel_3_0.png" /> Jalur MRT<br />\
    <img src="styles/legend/JalurRel_3_1.png" /> Jalur KRL<br />\
    <img src="styles/legend/JalurRel_3_2.png" /> Jalur KRL<br />\
    <img src="styles/legend/JalurRel_3_3.png" /> Jalur KRL<br />' });
var format_KRL_MRT_LRT_4 = new ol.format.GeoJSON();
var features_KRL_MRT_LRT_4 = format_KRL_MRT_LRT_4.readFeatures(json_KRL_MRT_LRT_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KRL_MRT_LRT_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KRL_MRT_LRT_4.addFeatures(features_KRL_MRT_LRT_4);
var lyr_KRL_MRT_LRT_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KRL_MRT_LRT_4, 
                style: style_KRL_MRT_LRT_4,
                popuplayertitle: 'KRL_MRT_LRT',
                interactive: true,
    title: 'KRL_MRT_LRT<br />\
    <img src="styles/legend/KRL_MRT_LRT_4_0.png" /> Stasiun KRL<br />\
    <img src="styles/legend/KRL_MRT_LRT_4_1.png" /> Stasiun LRT<br />\
    <img src="styles/legend/KRL_MRT_LRT_4_2.png" /> Stasiun MRT<br />' });
var format_Sekolah_5 = new ol.format.GeoJSON();
var features_Sekolah_5 = format_Sekolah_5.readFeatures(json_Sekolah_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sekolah_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sekolah_5.addFeatures(features_Sekolah_5);
var lyr_Sekolah_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sekolah_5, 
                style: style_Sekolah_5,
                popuplayertitle: 'Sekolah',
                interactive: true,
                title: '<img src="styles/legend/Sekolah_5.png" /> Sekolah'
            });

lyr_ESRIGraylight_0.setVisible(true);lyr_BatasAdministrasi_1.setVisible(true);lyr_JalurLRT_2.setVisible(true);lyr_JalurRel_3.setVisible(true);lyr_KRL_MRT_LRT_4.setVisible(true);lyr_Sekolah_5.setVisible(true);
var layersList = [lyr_ESRIGraylight_0,lyr_BatasAdministrasi_1,lyr_JalurLRT_2,lyr_JalurRel_3,lyr_KRL_MRT_LRT_4,lyr_Sekolah_5];
lyr_BatasAdministrasi_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', });
lyr_JalurLRT_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'JMLREL': 'JMLREL', 'KEBREL': 'KEBREL', 'KLSREL': 'KLSREL', 'KMXREL': 'KMXREL', 'TIPREL': 'TIPREL', 'SHAPE_Length': 'SHAPE_Length', });
lyr_JalurRel_3.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'STSJRN': 'STSJRN', 'WADMPR': 'WADMPR', 'WADMKK': 'WADMKK', 'REMARK': 'REMARK', 'SBDATA': 'SBDATA', });
lyr_KRL_MRT_LRT_4.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'DOPSTA': 'DOPSTA', 'FGSSTA': 'FGSSTA', 'KLSSTA': 'KLSSTA', 'KMTSTA': 'KMTSTA', 'KODKOD': 'KODKOD', 'KONKON': 'KONKON', 'LINSTA': 'LINSTA', 'WILSTA': 'WILSTA', });
lyr_Sekolah_5.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'smoking': 'smoking', 'mapillary': 'mapillary', 'roof_shape': 'roof_shape', 'name_id': 'name_id', 'opening_ho': 'opening_ho', 'internet_a': 'internet_a', 'contact_in': 'contact_in', 'image': 'image', 'descriptio': 'descriptio', 'source_sch': 'source_sch', 'school': 'school', 'wheelchair': 'wheelchair', 'email': 'email', 'code': 'code', 'hazard_pro': 'hazard_pro', 'isced_leve': 'isced_leve', 'name_vi': 'name_vi', 'wikimedia_': 'wikimedia_', 'landuse': 'landuse', 'start_date': 'start_date', 'sport': 'sport', 'check_date': 'check_date', 'object_id': 'object_id', 'water_sour': 'water_sour', 'official_n': 'official_n', 'designatio': 'designatio', 'short_name': 'short_name', 'nama': 'nama', 'addr_state': 'addr_state', 'operator': 'operator', 'addr_subdi': 'addr_subdi', 'addr_provi': 'addr_provi', 'addr_distr': 'addr_distr', 'addr_count': 'addr_count', 'phone': 'phone', 'industrial': 'industrial', 'addr_house': 'addr_house', 'height': 'height', 'name_en': 'name_en', 'leisure': 'leisure', 'education': 'education', 'wikipedia_': 'wikipedia_', 'wikipedia': 'wikipedia', 'wikidata': 'wikidata', 'type_id': 'type_id', 'website': 'website', 'int_name': 'int_name', 'building_u': 'building_u', 'religion': 'religion', 'grades': 'grades', 'denominati': 'denominati', 'water_so_1': 'water_so_1', 'toilets_nu': 'toilets_nu', 'toilet_fac': 'toilet_fac', 'shelter_ty': 'shelter_ty', 'kitchen_fa': 'kitchen_fa', 'alt_name': 'alt_name', 'flood_pron': 'flood_pron', 'evacuation': 'evacuation', 'addr_stree': 'addr_stree', 'addr_postc': 'addr_postc', 'addr_hou_1': 'addr_hou_1', 'layer': 'layer', 'capacity': 'capacity', 'buildings_': 'buildings_', 'type': 'type', 'school_typ': 'school_typ', 'operator_t': 'operator_t', 'name': 'name', 'capacity_p': 'capacity_p', 'building_w': 'building_w', 'building_s': 'building_s', 'building_r': 'building_r', 'building_l': 'building_l', 'building_f': 'building_f', 'building_c': 'building_c', 'building': 'building', 'backup_gen': 'backup_gen', 'addr_full': 'addr_full', 'addr_city': 'addr_city', 'access_roo': 'access_roo', });
lyr_BatasAdministrasi_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'Range', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'Range', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_JalurLRT_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'JMLREL': 'Range', 'KEBREL': 'Range', 'KLSREL': 'Range', 'KMXREL': 'TextEdit', 'TIPREL': 'Range', 'SHAPE_Length': 'TextEdit', });
lyr_JalurRel_3.set('fieldImages', {'NAMOBJ': 'TextEdit', 'STSJRN': 'TextEdit', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_KRL_MRT_LRT_4.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'DOPSTA': 'TextEdit', 'FGSSTA': 'TextEdit', 'KLSSTA': 'TextEdit', 'KMTSTA': 'TextEdit', 'KODKOD': 'TextEdit', 'KONKON': 'TextEdit', 'LINSTA': 'TextEdit', 'WILSTA': 'TextEdit', });
lyr_Sekolah_5.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'amenity': 'TextEdit', 'smoking': 'TextEdit', 'mapillary': 'TextEdit', 'roof_shape': 'TextEdit', 'name_id': 'TextEdit', 'opening_ho': 'TextEdit', 'internet_a': 'TextEdit', 'contact_in': 'TextEdit', 'image': 'TextEdit', 'descriptio': 'TextEdit', 'source_sch': 'TextEdit', 'school': 'TextEdit', 'wheelchair': 'TextEdit', 'email': 'TextEdit', 'code': 'TextEdit', 'hazard_pro': 'TextEdit', 'isced_leve': 'TextEdit', 'name_vi': 'TextEdit', 'wikimedia_': 'TextEdit', 'landuse': 'TextEdit', 'start_date': 'TextEdit', 'sport': 'TextEdit', 'check_date': 'TextEdit', 'object_id': 'TextEdit', 'water_sour': 'TextEdit', 'official_n': 'TextEdit', 'designatio': 'TextEdit', 'short_name': 'TextEdit', 'nama': 'TextEdit', 'addr_state': 'TextEdit', 'operator': 'TextEdit', 'addr_subdi': 'TextEdit', 'addr_provi': 'TextEdit', 'addr_distr': 'TextEdit', 'addr_count': 'TextEdit', 'phone': 'TextEdit', 'industrial': 'TextEdit', 'addr_house': 'TextEdit', 'height': 'TextEdit', 'name_en': 'TextEdit', 'leisure': 'TextEdit', 'education': 'TextEdit', 'wikipedia_': 'TextEdit', 'wikipedia': 'TextEdit', 'wikidata': 'TextEdit', 'type_id': 'TextEdit', 'website': 'TextEdit', 'int_name': 'TextEdit', 'building_u': 'TextEdit', 'religion': 'TextEdit', 'grades': 'TextEdit', 'denominati': 'TextEdit', 'water_so_1': 'TextEdit', 'toilets_nu': 'TextEdit', 'toilet_fac': 'TextEdit', 'shelter_ty': 'TextEdit', 'kitchen_fa': 'TextEdit', 'alt_name': 'TextEdit', 'flood_pron': 'TextEdit', 'evacuation': 'TextEdit', 'addr_stree': 'TextEdit', 'addr_postc': 'TextEdit', 'addr_hou_1': 'TextEdit', 'layer': 'TextEdit', 'capacity': 'TextEdit', 'buildings_': 'TextEdit', 'type': 'TextEdit', 'school_typ': 'TextEdit', 'operator_t': 'TextEdit', 'name': 'TextEdit', 'capacity_p': 'TextEdit', 'building_w': 'TextEdit', 'building_s': 'TextEdit', 'building_r': 'TextEdit', 'building_l': 'TextEdit', 'building_f': 'TextEdit', 'building_c': 'TextEdit', 'building': 'TextEdit', 'backup_gen': 'TextEdit', 'addr_full': 'TextEdit', 'addr_city': 'TextEdit', 'access_roo': 'TextEdit', });
lyr_BatasAdministrasi_1.set('fieldLabels', {'OBJECTID': 'inline label - visible with data', 'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'KDBBPS': 'inline label - visible with data', 'KDCBPS': 'inline label - visible with data', 'KDCPUM': 'inline label - visible with data', 'KDEBPS': 'inline label - visible with data', 'KDEPUM': 'inline label - visible with data', 'KDPBPS': 'inline label - visible with data', 'KDPKAB': 'inline label - visible with data', 'KDPPUM': 'inline label - visible with data', 'LUASWH': 'inline label - visible with data', 'TIPADM': 'inline label - visible with data', 'WADMKC': 'inline label - visible with data', 'WADMKD': 'inline label - visible with data', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'WIADKC': 'inline label - visible with data', 'WIADKK': 'inline label - visible with data', 'WIADPR': 'inline label - visible with data', 'WIADKD': 'inline label - visible with data', 'SHAPE_Length': 'inline label - visible with data', 'SHAPE_Area': 'inline label - visible with data', });
lyr_JalurLRT_2.set('fieldLabels', {'OBJECTID': 'inline label - visible with data', 'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'JMLREL': 'inline label - visible with data', 'KEBREL': 'inline label - visible with data', 'KLSREL': 'inline label - visible with data', 'KMXREL': 'inline label - visible with data', 'TIPREL': 'inline label - visible with data', 'SHAPE_Length': 'inline label - visible with data', });
lyr_JalurRel_3.set('fieldLabels', {'NAMOBJ': 'inline label - visible with data', 'STSJRN': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'WADMKK': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'SBDATA': 'inline label - visible with data', });
lyr_KRL_MRT_LRT_4.set('fieldLabels', {'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'DOPSTA': 'inline label - visible with data', 'FGSSTA': 'inline label - visible with data', 'KLSSTA': 'inline label - visible with data', 'KMTSTA': 'inline label - visible with data', 'KODKOD': 'inline label - visible with data', 'KONKON': 'inline label - visible with data', 'LINSTA': 'inline label - visible with data', 'WILSTA': 'inline label - visible with data', });
lyr_Sekolah_5.set('fieldLabels', {'full_id': 'inline label - visible with data', 'osm_id': 'inline label - visible with data', 'osm_type': 'inline label - visible with data', 'amenity': 'inline label - visible with data', 'smoking': 'inline label - visible with data', 'mapillary': 'inline label - visible with data', 'roof_shape': 'inline label - visible with data', 'name_id': 'inline label - visible with data', 'opening_ho': 'inline label - visible with data', 'internet_a': 'inline label - visible with data', 'contact_in': 'inline label - visible with data', 'image': 'inline label - visible with data', 'descriptio': 'inline label - visible with data', 'source_sch': 'inline label - visible with data', 'school': 'inline label - visible with data', 'wheelchair': 'inline label - visible with data', 'email': 'inline label - visible with data', 'code': 'inline label - visible with data', 'hazard_pro': 'inline label - visible with data', 'isced_leve': 'inline label - visible with data', 'name_vi': 'inline label - visible with data', 'wikimedia_': 'inline label - visible with data', 'landuse': 'inline label - visible with data', 'start_date': 'inline label - visible with data', 'sport': 'inline label - visible with data', 'check_date': 'inline label - visible with data', 'object_id': 'inline label - visible with data', 'water_sour': 'inline label - visible with data', 'official_n': 'inline label - visible with data', 'designatio': 'inline label - visible with data', 'short_name': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'addr_state': 'inline label - visible with data', 'operator': 'inline label - visible with data', 'addr_subdi': 'inline label - visible with data', 'addr_provi': 'inline label - visible with data', 'addr_distr': 'inline label - visible with data', 'addr_count': 'inline label - visible with data', 'phone': 'inline label - visible with data', 'industrial': 'inline label - visible with data', 'addr_house': 'inline label - visible with data', 'height': 'inline label - visible with data', 'name_en': 'inline label - visible with data', 'leisure': 'inline label - visible with data', 'education': 'inline label - visible with data', 'wikipedia_': 'inline label - visible with data', 'wikipedia': 'inline label - visible with data', 'wikidata': 'inline label - visible with data', 'type_id': 'inline label - visible with data', 'website': 'inline label - visible with data', 'int_name': 'inline label - visible with data', 'building_u': 'inline label - visible with data', 'religion': 'inline label - visible with data', 'grades': 'inline label - visible with data', 'denominati': 'inline label - visible with data', 'water_so_1': 'inline label - visible with data', 'toilets_nu': 'inline label - visible with data', 'toilet_fac': 'inline label - visible with data', 'shelter_ty': 'inline label - visible with data', 'kitchen_fa': 'inline label - visible with data', 'alt_name': 'inline label - visible with data', 'flood_pron': 'inline label - visible with data', 'evacuation': 'inline label - visible with data', 'addr_stree': 'inline label - visible with data', 'addr_postc': 'inline label - visible with data', 'addr_hou_1': 'inline label - visible with data', 'layer': 'inline label - visible with data', 'capacity': 'inline label - visible with data', 'buildings_': 'inline label - visible with data', 'type': 'inline label - visible with data', 'school_typ': 'inline label - visible with data', 'operator_t': 'inline label - visible with data', 'name': 'inline label - visible with data', 'capacity_p': 'inline label - visible with data', 'building_w': 'inline label - visible with data', 'building_s': 'inline label - visible with data', 'building_r': 'inline label - visible with data', 'building_l': 'inline label - visible with data', 'building_f': 'inline label - visible with data', 'building_c': 'inline label - visible with data', 'building': 'inline label - visible with data', 'backup_gen': 'inline label - visible with data', 'addr_full': 'inline label - visible with data', 'addr_city': 'inline label - visible with data', 'access_roo': 'inline label - visible with data', });
lyr_Sekolah_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});