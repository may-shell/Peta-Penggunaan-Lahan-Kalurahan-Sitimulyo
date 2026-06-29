var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_BatasKalurahanSitimulyo_1 = new ol.format.GeoJSON();
var features_BatasKalurahanSitimulyo_1 = format_BatasKalurahanSitimulyo_1.readFeatures(json_BatasKalurahanSitimulyo_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKalurahanSitimulyo_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKalurahanSitimulyo_1.addFeatures(features_BatasKalurahanSitimulyo_1);
var lyr_BatasKalurahanSitimulyo_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKalurahanSitimulyo_1, 
                style: style_BatasKalurahanSitimulyo_1,
                popuplayertitle: 'Batas Kalurahan Sitimulyo',
                interactive: true,
                title: '<img src="styles/legend/BatasKalurahanSitimulyo_1.png" /> Batas Kalurahan Sitimulyo'
            });
var format_VegetasiSitimulyo_2 = new ol.format.GeoJSON();
var features_VegetasiSitimulyo_2 = format_VegetasiSitimulyo_2.readFeatures(json_VegetasiSitimulyo_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VegetasiSitimulyo_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VegetasiSitimulyo_2.addFeatures(features_VegetasiSitimulyo_2);
var lyr_VegetasiSitimulyo_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VegetasiSitimulyo_2, 
                style: style_VegetasiSitimulyo_2,
                popuplayertitle: 'Vegetasi Sitimulyo',
                interactive: true,
                title: '<img src="styles/legend/VegetasiSitimulyo_2.png" /> Vegetasi Sitimulyo'
            });
var format_PermukimanSitimulyo_3 = new ol.format.GeoJSON();
var features_PermukimanSitimulyo_3 = format_PermukimanSitimulyo_3.readFeatures(json_PermukimanSitimulyo_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PermukimanSitimulyo_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PermukimanSitimulyo_3.addFeatures(features_PermukimanSitimulyo_3);
var lyr_PermukimanSitimulyo_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PermukimanSitimulyo_3, 
                style: style_PermukimanSitimulyo_3,
                popuplayertitle: 'Permukiman Sitimulyo',
                interactive: true,
                title: '<img src="styles/legend/PermukimanSitimulyo_3.png" /> Permukiman Sitimulyo'
            });
var format_JalanSitimulyo_4 = new ol.format.GeoJSON();
var features_JalanSitimulyo_4 = format_JalanSitimulyo_4.readFeatures(json_JalanSitimulyo_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanSitimulyo_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanSitimulyo_4.addFeatures(features_JalanSitimulyo_4);
var lyr_JalanSitimulyo_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanSitimulyo_4, 
                style: style_JalanSitimulyo_4,
                popuplayertitle: 'Jalan Sitimulyo',
                interactive: true,
                title: '<img src="styles/legend/JalanSitimulyo_4.png" /> Jalan Sitimulyo'
            });
var format_SungaiiSitimulyo_5 = new ol.format.GeoJSON();
var features_SungaiiSitimulyo_5 = format_SungaiiSitimulyo_5.readFeatures(json_SungaiiSitimulyo_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SungaiiSitimulyo_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SungaiiSitimulyo_5.addFeatures(features_SungaiiSitimulyo_5);
var lyr_SungaiiSitimulyo_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SungaiiSitimulyo_5, 
                style: style_SungaiiSitimulyo_5,
                popuplayertitle: 'Sungaii Sitimulyo',
                interactive: true,
                title: '<img src="styles/legend/SungaiiSitimulyo_5.png" /> Sungaii Sitimulyo'
            });
var format_SungaiSitimulyo_6 = new ol.format.GeoJSON();
var features_SungaiSitimulyo_6 = format_SungaiSitimulyo_6.readFeatures(json_SungaiSitimulyo_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SungaiSitimulyo_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SungaiSitimulyo_6.addFeatures(features_SungaiSitimulyo_6);
var lyr_SungaiSitimulyo_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SungaiSitimulyo_6, 
                style: style_SungaiSitimulyo_6,
                popuplayertitle: 'Sungai Sitimulyo',
                interactive: true,
                title: '<img src="styles/legend/SungaiSitimulyo_6.png" /> Sungai Sitimulyo'
            });

lyr_OSMStandard_0.setVisible(true);lyr_BatasKalurahanSitimulyo_1.setVisible(true);lyr_VegetasiSitimulyo_2.setVisible(true);lyr_PermukimanSitimulyo_3.setVisible(true);lyr_JalanSitimulyo_4.setVisible(true);lyr_SungaiiSitimulyo_5.setVisible(true);lyr_SungaiSitimulyo_6.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_BatasKalurahanSitimulyo_1,lyr_VegetasiSitimulyo_2,lyr_PermukimanSitimulyo_3,lyr_JalanSitimulyo_4,lyr_SungaiiSitimulyo_5,lyr_SungaiSitimulyo_6];
lyr_BatasKalurahanSitimulyo_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'snippet': 'snippet', });
lyr_VegetasiSitimulyo_2.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'snippet': 'snippet', });
lyr_PermukimanSitimulyo_3.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'snippet': 'snippet', });
lyr_JalanSitimulyo_4.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'snippet': 'snippet', });
lyr_SungaiiSitimulyo_5.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'snippet': 'snippet', });
lyr_SungaiSitimulyo_6.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'snippet': 'snippet', });
lyr_BatasKalurahanSitimulyo_1.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'snippet': '', });
lyr_VegetasiSitimulyo_2.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'snippet': '', });
lyr_PermukimanSitimulyo_3.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'snippet': '', });
lyr_JalanSitimulyo_4.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'snippet': '', });
lyr_SungaiiSitimulyo_5.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'snippet': '', });
lyr_SungaiSitimulyo_6.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'snippet': '', });
lyr_BatasKalurahanSitimulyo_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'snippet': 'no label', });
lyr_VegetasiSitimulyo_2.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'snippet': 'no label', });
lyr_PermukimanSitimulyo_3.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'snippet': 'no label', });
lyr_JalanSitimulyo_4.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'snippet': 'no label', });
lyr_SungaiiSitimulyo_5.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'snippet': 'no label', });
lyr_SungaiSitimulyo_6.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'snippet': 'no label', });
lyr_SungaiSitimulyo_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});