var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_WorldAquifers_1 = new ol.format.GeoJSON();
var features_WorldAquifers_1 = format_WorldAquifers_1.readFeatures(json_WorldAquifers_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WorldAquifers_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WorldAquifers_1.addFeatures(features_WorldAquifers_1);
var lyr_WorldAquifers_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WorldAquifers_1, 
                style: style_WorldAquifers_1,
                popuplayertitle: 'World Aquifers',
                interactive: true,
    title: 'World Aquifers<br />\
    <img src="styles/legend/WorldAquifers_1_0.png" /> -2.581 - -0.015<br />\
    <img src="styles/legend/WorldAquifers_1_1.png" /> -0.015 - 0.016<br />\
    <img src="styles/legend/WorldAquifers_1_2.png" /> 0.016 - 0.078<br />\
    <img src="styles/legend/WorldAquifers_1_3.png" /> 0.078 - 0.303<br />\
    <img src="styles/legend/WorldAquifers_1_4.png" /> 0.303 - 2.951<br />' });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_WorldAquifers_1.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_WorldAquifers_1];
lyr_WorldAquifers_1.set('fieldAliases', {'ogc_fid': 'ogc_fid', 'm_per_year': 'MetersChange per Year', 'aquifer': 'Aquifer Name', 'broader': 'broader', });
lyr_WorldAquifers_1.set('fieldImages', {'ogc_fid': 'Hidden', 'm_per_year': 'TextEdit', 'aquifer': 'TextEdit', 'broader': 'Hidden', });
lyr_WorldAquifers_1.set('fieldLabels', {'m_per_year': 'no label', 'aquifer': 'no label', });
lyr_WorldAquifers_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});