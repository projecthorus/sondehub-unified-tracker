// detect if mobile
var is_mobile = false;

(function(a,b){if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(a)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0,4))) is_mobile = true;})(navigator.userAgent||navigator.vendor||window.opera);

// hash url
var history_supported = (typeof history !== 'undefined');

const searchForm = document.querySelector("header .search form");
const searchbox = searchForm.querySelector("input[type='text']");
const callsignbox = document.getElementById('cc_callsign');
const chasecarToggle = document.getElementById("sw_chasecar");
const timebox = document.getElementById('timebox');
const lookanglesbox = document.getElementById('lookanglesbox');

var stText, updatedText, stTimer, modulationFilterElement; // assigned value when created in sondehub.js > load()

if (isProfessional()) {
    searchbox.setAttribute("placeholder", "Sonde Serial");
}
else if (isAmateur()) {
    searchbox.setAttribute("placeholder", "Callsign");
}

// Hide Elements
function hideElement(element) {
    element.style.display = 'none';
}

function hideQuerySelectorAll(queryString) {
    document.querySelectorAll(queryString).forEach((element) => hideElement(element));
}

function hideQuerySelector(queryString) {
    hideElement(document.querySelector(queryString));
}

function hideElementById(queryString) {
    hideElement(document.getElementById(queryString));
}


// Unhide Elements
function unhideElement(element) {
    element.style.display = '';
}

function unhideQuerySelectorAll(queryString) {
    document.querySelectorAll(queryString).forEach((element) => unhideElement(element));
}

function unhideQuerySelector(queryString) {
    unhideElement(document.querySelector(queryString));
}

function unhideElementById(queryString) {
    unhideElement(document.getElementById(queryString));
}

// Toggle On
function switchOn(element) {
    element.classList.add('on');
    element.classList.remove('off');
}
// Toggle Off
function switchOff(element) {
    element.classList.remove('on');
    element.classList.add('off');
}

// Active
function addActive(element) {
    element.classList.add('active');
}
function removeActive(element) {
    element.classList.remove('active');
}

function switchPresent(element){
    element.classList.remove('past');
    element.classList.add('present');
}

function switchPast(element){
    element.classList.add('past');
    element.classList.remove('present');
}

function hashFeatureFlagChecker(v) {
    return v == null || v.trim().length == 0 || !!parseInt(v);
}

function lhash_update(history_step) {
    history_step = !!history_step;

    var url = document.location.href.split("#",1)[0];
    var hash = "";

    // generate hash
    hash += "mt=" + selectedLayer;
    hash += "&mz=" + map.getZoom();

    if(!/^[a-z0-9]{32}$/ig.exec(wvar.query)) {
        hash += "&qm=" + wvar.mode;
    }

    if(follow_vehicle === null || manual_pan) {
        var latlng = map.getCenter();
        hash += "&mc=" + roundNumber(latlng.lat, 5) +
                "," + roundNumber(latlng.lng, 5);
    }

    if(follow_vehicle !== null) {
        hash += "&f=" + follow_vehicle;
    }

    if(wvar.query !== "") {
        hash += "&q=" + wvar.query;
        searchbox.value = wvar.query;
    }

    // other vars
    if(wvar.nyan) {
        hash += "&nyan=1";
    }

    // If Index Colouring is disabled, and it's Amateur
    // If Index Colouring is enbaled, and it's Professional
    if(!wvar.indexColouring === !!isAmateur()) {
        hash += `&indexColouring=${wvar.indexColouring ? 1: 0}`;
    }
    if(wvar.nena) {
        hash += "&nena=1";
    }

    if(wvar.box) { // We just need something to change so we can trigger the back button correctly
        hash += "&box="+wvar.box;
    }
    // Amateur Only
    if (modulationFilterElement && modulationFilterElement.value != "all"){
        hash += "&mo=" + modulationFilterElement.value;
    }

    hash = encodeURI(hash);
    // set state
    if(history_supported) {
        if(!history_step) {
            history.replaceState(null, null, url + "#!" + hash);
        } else {
            history.pushState(null, null, url + "#!" + hash);
        }
    } else {
        document.location.hash = "!" + hash;
    }
}

// wvar detection
const wvarTemplate = {
    enabled: false,
    vlist: true,
    graph: true,
    graph_exapnded: false,
    focus: "",
    mode: getDefaultTimePeriod(),
    zoom: true,
    query: "",
    nyan: false,
    site: 0,
    indexColouring: isAmateur(),
    nena: false,
    box: ""
};

var wvar = structuredClone(wvarTemplate);

function load_hash(no_refresh) {
    no_refresh = (no_refresh === null);
    var hash = window.location.hash.slice(2);

    if(hash === "") return;

    var parms = hash.split('&');
    var refresh = false;
    var refocus = false;

    // defaults
    manual_pan = false;

    var def = structuredClone(wvarTemplate);

    parms.forEach(function(v) {
        v = v.split('=');
        k = v[0];
        v = decodeURIComponent(v[1] ?? "");

        switch(k) {
            // Map Tile
            case "mt":
                if(map && baseMaps.hasOwnProperty(v)) {
                    map.removeLayer(baseMaps[selectedLayer]);
                    selectedLayer = v;
                    map.addLayer(baseMaps[v]);
                }
                break;
            // Map Zoom
            case "mz":
                if (map) {
                    map.setZoom(parseInt(v));
                }
                break;
            // Map Centre
            case "mc":
                def.zoom = false;
                manual_pan = true;
                v = v.split(',');
                var latlng = new L.LatLng(v[0], v[1]);
                if (map) {
                    map.panTo(latlng);
                }
                break;
            // Follow (Balloon that's open in the sidebar)
            case "f":
                if (isProfessional()) {
                    v = v.toUpperCase();
                }
                refocus = (follow_vehicle != v);
                follow_vehicle = v;
                def.focus = v;
                break;
            // Time Peroid
            case "qm":
                def.mode = validateTimePeriod(v);
                break;
            case "q":
                if (isProfessional()) {
                    v = v.toUpperCase();
                }
                def.query = v;
                searchbox.value = v;
                break;
            case "site":
                focusID = v;
                gotoSite(v);
                break;
            // Side Panel Open
            case "box":
                def[k] = v;
                break;
            case "nyan":  // Nyan Cat Icons
            case "nena":  // Hast du etwas Zeit für mich?
            case "indexColouring": // Amaetur by default, the ballon's colour is determined by the order they loaded in, hence index
                def[k] = hashFeatureFlagChecker(v);
                break;
            // Modulation Filter (Amateur Only)
            case "mo":
                // load_hash gets called a number of times, including in "callBack", so I can skip setting the modulation filter element if it's null
                if (modulationFilterElement !== null) {
                    modulationFilterElement.value = v;
                    sidebar_update();
                }
                break;
        }
    });

    // check if we should force refresh
    ['mode','query','nyan','nena','indexColouring'].forEach(function(k) {
        if(wvar[k] != def[k]) { 
            refresh = true;
        }
    });

    $.extend(true, wvar, def);
    // Map condition and nested if statements only in professional
    if (map){
        hideQuerySelectorAll(".flatpage");
        if (def["box"]){
            var element = document.getElementById(def["box"]);
            if (element !== null) {
                unhideElement(element);
            }
            else {
                def["box"] = null;
            }
        }
        checkSize(); // Professional Only 
        wvar["box"] = def["box"];
    
        // force refresh
        if(!no_refresh) {
            if(refresh) {
                zoomed_in = false;
                clean_refresh(wvar.mode, true);
            }
            else if(refocus) {
                $(".row.active").removeClass('active');
                $(".vehicle"+vehicles[wvar.focus].uuid).addClass('active');
                followVehicle(wvar.focus, manual_pan, true);
            }
        }
        lhash_update();
    }
}
window.onhashchange = load_hash;

// loads the tracker interface
function trackerInit() {
    // update current position if we geolocation is available
    if(currentPosition) {
        updateCurrentPosition(currentPosition.lat, currentPosition.lon); 
    }

    if (currentPosition && manual_pan == false){
        coords = [currentPosition.lat, currentPosition.lon]
        zoomLevel = 9;
        map.setView(coords, zoomLevel, {animate: false});
    }

    $('#loading').hide(); // welcome screen
    $('header,#main').show(); // interface elements
    checkSize();

    // if we there is enough screen space open aboutbox on startup
    if(!is_mobile && !offline.get('opt_nowelcome') && $(window).width() > 900 && !wvar.box) {
        $('.nav li[function=about]').click(); 
    }

    if(is_mobile || wvar.enabled) $(".nav .wvar").hide();

    if(!is_mobile) {
        $.getScript("js/_jquery.flot.js", function() {
            $.getScript("js/plot_config.js", function() { checkSize(); if(!map) load(); });
        });
        if(wvar.graph) $('#telemetry_graph').attr('style','');

        return;
    }
    lhash_update(true);
}

// load the app after a 3s timeout
var initTimer = setTimeout(trackerInit, 3000);

var GPS_ts = null;
var GPS_lat = null;
var GPS_lon = null;
var GPS_alt = null;
var GPS_speed = null;
var CHASE_enabled = null;
var CHASE_listenerSent = false;
var CHASE_timer = 0;
var callsign = "";

function checkSize() {
    // we are in landscape mode
    w = window.innerWidth;

    // this is hacky fix for off by 1px that makes the vechicle list disappear
    wrect = document.body.getBoundingClientRect();
    // chrome seems to calculate the body bounding box differently from every other browser
    if (!!window.chrome) {
        w_fix = (w >= wrect.width) ? 1 : 0;
    } else {
        w_fix = (w === Math.floor(wrect.width)) ? 0 : 1;
    }

    w = (w < 320) ? 320 :  w; // absolute minimum 320px
    h = window.innerHeight;
    //h = (h < 300) ? 300 :  h; // absolute minimum 320px minus 20px for the iphone bar
    hh = $('header').height();

    ph = 0;

    if(w > 900 && $('.flatpage:visible').length) {
        ph = $('.flatpage:visible').width()+30;
    }
    $("#mapscreen,.flatpage").height(h-hh-5);

    sw = (wvar.vlist) ? 260 : 0;

    $('.container').width(w-20);

    if($('.landscape:visible').length) {
        $('#main').height(h-hh-5);
        if($('#telemetry_graph .graph_label').hasClass('active')) {
            $('#map').height(h-hh-5-200);
        } else {
            $('#map').height(h-hh-5);
        }
        $('body,#loading').height(h);
        $('#mapscreen,#map,#telemetry_graph,#telemetry_graph .holder').width(w-sw-ph-w_fix);
        $('#main').width(sw);
    } else { // portrait mode
        //if(h < 420) h = 420;
        var mh = (wvar.vlist) ? 150 : 0;

        $('body,#loading').height(h);
        $('#map,#mapscreen').height(h-hh-5-mh);
        $('#map,#mapscreen').width(w);
        $('#main').height(mh); // 180px is just enough to hold one expanded vehicle
        $('#main').width(w);
    }

    // this should hide the address bar on mobile phones, when possible
    window.scrollTo(0,1);

    if(map) map.invalidateSize();
}

window.onresize = checkSize;
window.onchangeorientation = checkSize;


// functions
function positionUpdateError(error) {
    switch(error.code)
    {
        case error.PERMISSION_DENIED:
            switchOff(chasecarToggle);
            break;
        default:
        break;
    }
}

var positionUpdateHandle = function(position) {
    var lat = position.coords.latitude;
    var lon = position.coords.longitude;
    var alt = (position.coords.altitude) ? position.coords.altitude : 0;
    var accuracy = (position.coords.accuracy) ? position.coords.accuracy : 0;
    var speed = (position.coords.speed) ? position.coords.speed : 0;

    // constantly update 'last updated' field, and display friendly time since last update
    if(!GPS_ts) {
        GPS_ts = parseInt(position.timestamp/1000);

        setInterval(function() {
            var delta_ts = parseInt(Date.now()/1000) - GPS_ts;

            // generate friendly timestamp
            var hours = Math.floor(delta_ts / 3600);
            var minutes = Math.floor(delta_ts / 60) % 60;
            var ts_str = (delta_ts >= 60) ?
                                ((hours)?hours+'h ':'') +
                                ((minutes)?minutes+'m':'') +
                                ' ago'
                            : 'just now';
            $('#cc_timestamp').text(ts_str);
        }, 30000);

        $('#cc_timestamp').text('just now');
    }

    // save position and update only if different is available
    if(CHASE_timer < (new Date()).getTime() &&
        (
        GPS_lat != lat ||
        GPS_lon != lon ||
        GPS_alt != alt ||
        GPS_speed != speed
        )
    )
    {
        GPS_lat = lat;
        GPS_lon = lon;
        GPS_alt = alt;
        GPS_speed = speed;
        GPS_ts = parseInt(position.timestamp/1000);
        $('#cc_timestamp').text('just now');

        // update look angles once we get position
        if(follow_vehicle !== null && vehicles[follow_vehicle] !== undefined) {
            update_lookangles(follow_vehicle);
        }

        if(CHASE_enabled) {
            ChaseCar.updatePosition(callsign, position);
            CHASE_timer = (new Date()).getTime() + 15000;
        }
    }

    // add/update marker on the map (sondehub.js)
    updateCurrentPosition(lat, lon);

    // round the coordinates
    lat = parseInt(lat * 10000)/10000;  // 4 decimal places (11m accuracy at equator)
    lon = parseInt(lon * 10000)/10000;  // 4 decimal places
    speed = parseInt(speed * 10)/10;        // 1 decimal place
    accuracy = parseInt(accuracy);
    alt = parseInt(alt);

    // dispaly them in the top right corner
    $('#app_name b').html(lat + '<br/>' + lon);

    // update chase car interface
    $('#cc_lat').text(lat);
    $('#cc_lon').text(lon);
    $('#cc_alt').text(alt + " m");
    $('#cc_accuracy').text(accuracy + " m");
    $('#cc_speed').text(speed + " m/s");
};

var twoZeroPad = function(n) {
    n = String(n);
    return (n.length<2) ? '0'+n : n;
};

// updates timebox
var updateTimebox = function(date) {
    var a,b,c,d,e,f,g,z;

    a = date.getUTCFullYear();
    b = twoZeroPad(date.getUTCMonth()+1); // months 0-11
    c = twoZeroPad(date.getUTCDate());
    e = twoZeroPad(date.getUTCHours());
    f = twoZeroPad(date.getUTCMinutes());
    g = twoZeroPad(date.getUTCSeconds());

    timebox.querySelector(".current").innerText = "UTC: "+a+'-'+b+'-'+c+' '+e+':'+f+':'+g;

    a = date.getFullYear();
    b = twoZeroPad(date.getMonth()+1); // months 0-11
    c = twoZeroPad(date.getDate());
    e = twoZeroPad(date.getHours());
    f = twoZeroPad(date.getMinutes());
    g = twoZeroPad(date.getSeconds());
    z = date.getTimezoneOffset() / -60;

    timebox.querySelector(".local").innerText = "Local: "+a+'-'+b+'-'+c+' '+e+':'+f+':'+g+" "+((z<0)?"-":"+")+z;
};

var format_time_friendly = function(start, end) {
    var dt = Math.floor((end - start) / 1000);;
    if(dt < 0) return null;

    if(dt < 60) return dt + 's';
    else if(dt < 3600) return Math.floor(dt/60)+'m';
    else if(dt < 86400) {
        dt = Math.floor(dt/60);
        return Math.floor(dt/60)+'h '+(dt % 60)+'m';
    } else {
        dt = Math.floor(dt/3600);
        return Math.floor(dt/24)+'d '+(dt % 24)+'h';
    }
};

var format_coordinates = function(lat, lon, name) {
    var ua =  navigator.userAgent.toLowerCase();

    // Professional
    var span = document.createElement('span')
    var a = document.createElement("a")
    span.appendChild(a)
    // determine how to link the coordinates to a native app, if on a mobile device
    if(ua.indexOf('iphone') > -1) {
        a.href = 'maps://?q='+lat+','+lon
    } else if(ua.indexOf('android') > -1) {
        a.href = 'geo:'+lat+','+lon+'?q='+lat+','+lon+'('+name+')'
    } else {
        a.href = 'https://www.google.com/maps/search/?api=1&query='+lat+','+lon
        a.target="_blank"
        a.rel="noopener noreferrer"
    }
    a.innerText = roundNumber(lat, 5) + ', ' + roundNumber(lon, 5)

    return span.innerHTML;
};

// runs every second
var updateTime = function(date) {
    // update timebox
    if (timebox) updateTimebox(date);

    // update friendly delta time fields
    elm = document.querySelectorAll(".friendly-dtime");
    if(elm.length > 0) {
        var now = new Date().getTime();

        elm.forEach((e) => {
            var ts = e.getAttribute('data-timestamp');
            if (ts === null) return;
            var str = format_time_friendly(ts, now);
            if(str) e.innerText = str + ' ago';
        });
    }
};

$(window).ready(function() {
    // refresh timebox
    setInterval(function() {
        updateTime(new Date());
    }, 1000);

    // resize elements if needed
    checkSize();

    var graphOpen = function() {
        var mapE = document.getElementById("map");
        var graphE = document.getElementById("telemetry_graph");
        var h = mapE.offsetHeight;

        if (e.classList.contains("active")) {
            removeActive(e);
            h += graphE.offsetHeight;

            plot_open = false;
        }
        else {
            addActive(e);
            h -= graphE.offsetHeight;

            plot_open = true;
        }
        // Cancels all animations on the map
        mapE.getAnimations().forEach((e) => e.pause());
        // Sets the height of map to new size
        mapE.style.height = h + "px";

        if (map){
            map.invalidateSize();
        }

        if (plot_open &&
            follow_vehicle !== null &&
            (follow_vehicle != graph_vehicle || vehicles[follow_vehicle].graph_data_updated)
        ){
            updateGraph(follow_vehicle, true);
        }
    }

    e = document.querySelector('#telemetry_graph .graph_label');
    e.addEventListener("click", () => graphOpen());

    // expand graph on startup, if nessary
    if(wvar.graph_expanded){
        graphOpen();
    }

    $("#main").on('click','.row .data .vbutton.path', function(event) {
        event.stopPropagation();

        var elm = $(this);
        var name = elm.attr('data-vcallsign');

        if(elm.hasClass("active")) {
            elm.removeClass('active');
            set_polyline_visibility(name, false);
        }
        else {
            elm.addClass('active');
            set_polyline_visibility(name, true);
        }
    });

    // Amateur only
    $("#main").on('click','.row .data .sbutton.hysplit', function(event) {
        event.stopPropagation();

        var elm = $(this);
        var name = elm.attr('data-vcallsign');

        if(elm.hasClass("active")) {
            elm.removeClass('active');
            processHysplit(name, false);
        }
        else {
            elm.addClass('active');
            processHysplit(name, true);
        }
    });

    // reset nite-overlay and timebox when mouse goes out of the graph box
    $("#telemetry_graph").on('mouseout','.holder', function() {
        if(plot_crosshair_locked) return;

        updateGraph(null, true);
    });

    // hand cursor for dragging the vehicle list
    $("#main").on("mousedown", ".row", function () {
        $("#main").addClass("drag");
    });
    $("body").on("mouseup", function () {
        $("#main").removeClass("drag");
    });

    // follow vehicle by clicking on data
    $('#main').on('click', '.row .data', function() {
        var e = $(this).parent();

        followVehicle(e.attr('data-vcallsign'));
    });

    // expand/collapse data when header is clicked
    $('#main').on('click', '.row .header', function() {
        var e = $(this).parent();
        if(e.hasClass('active')) {
            // collapse data for selected vehicle
            e.removeClass('active');
            e.find('.data').hide();


            // disable following only we are collapsing the followed vehicle
            if(follow_vehicle !== null && follow_vehicle == e.attr('data-vcallsign')) {
                stopFollow();
            }
        } else {
            // expand data for selected vehicle
            e.addClass('active');
            e.find('.data').show();


            // auto scroll when expanding an item
            if($('.portrait:visible').length) {
                var eName = "." + e.parent().attr('class') + " ." + e.attr('class').match(/vehicle\d+/)[0];
                $(eName)[0].scrollIntoView({ behavior: "smooth", block: "end", inline: "nearest" })
            }

            // pan to selected vehicle
            followVehicle(e.attr('data-vcallsign'));
        }
    });

    // menu interface options
    document.querySelectorAll('.nav li').forEach((li) => {
        li.addEventListener("click", () => {
            var name = li.getAttribute('function');

            // makes the menu buttons act like a switch
            var box = document.getElementById(name+"box");
            if (box.checkVisibility()){
                hideElement(box);
                wvar.box = null;
            }
            else {
                hideQuerySelectorAll('.flatpage');
                unhideElement(box);
                box.scrollTo(top);
                wvar.box = box.id;
            }

            lhash_update(true);
        
            checkSize();
        });
    });

    // toggle functionality for switch button
    chasecarToggle.addEventListener("click", function() {
        // turning the switch off
        if(chasecarToggle.classList.contains('on')) {
            callsignbox.disabled = false;
            switchOff(chasecarToggle);

            CHASE_enabled = null;
            //CHASE_enabled = false;

            // blue man reappers :)
            if(currentPosition && currentPosition.marker) {
                map.addLayer(currentPosition.marker);
            }
        // turning the switch on
        } else {
            if(callsign == null || callsign.length < 3) { alert('Please enter a valid callsign, at least 3 characters'); return; }
            if(!callsign.match(/^[a-zA-Z0-9\_\-]+$/)) { alert('Invalid characters in callsign (use only a-z,0-9,-,_)'); return; }

            callsignbox.disabled = true;
            switchOn(chasecarToggle);

            // if already have a position push it to SondeHub
            if(GPS_ts) {
                ChaseCar.updatePosition(callsign, { coords: { latitude: GPS_lat, longitude: GPS_lon, altitude: GPS_alt, speed: GPS_speed }});
            }

            CHASE_enabled = true;

            // hide the blue man
            if(currentPosition && currentPosition.marker) map.removeLayer(currentPosition.marker);
        }
    });

    // Chase Car
    // remember callsign as a cookie
    callsignbox.addEventListener("keyup", function() {
        callsign = callsignbox.value.trim();
        offline.set('callsign', callsign); // put in localStorage
        CHASE_listenerSent = false;
    });

    // load value from localStorage
    callsign = offline.get('callsign');
    callsignbox.value = callsign;

    // settings page

    // list of all switches
    const settingOpts = {
        "imperial": document.getElementById("sw_imperial"),
        "haxis_hours": document.getElementById("sw_haxis_hours"),
        "daylight": document.getElementById("sw_daylight"),
        "hide_receivers": document.getElementById("sw_hide_receivers"),
        "hide_chase": document.getElementById("sw_hide_chase"),
        "hide_timebox": document.getElementById("sw_hide_timebox"),
        "hilight_vehicle": document.getElementById("sw_hilight_vehicle"),
        "hide_titles": document.getElementById("sw_hide_titles"),
        "selective_sidebar": document.getElementById("sw_selective_sidebar"),
        "nowelcome": document.getElementById("sw_nowelcome"),
        "interpolate": document.getElementById("sw_interpolate"),
        "hide_horizon": document.getElementById("sw_hide_horizon"),
        // Amateur Only Options
        "show_aprs": document.getElementById("sw_show_aprs"),
        "show_testing": document.getElementById("sw_show_testing"),
        "float_wide": document.getElementById("sw_float_wide"),
        // Professional Only Options
        "hide_recoveries": document.getElementById("sw_hide_recoveries"),
        "layers_launches": document.getElementById("sw_layers_launches"),
    }
    // Looping through all the settings objects
    Object.entries(settingOpts).forEach(([name, e]) => {
        var opt_name = "opt_" + name;
        // Add Listener when switches are toggled
        e.addEventListener("click", () => {
            var on;

            if(e.classList.contains('on')) {
                switchOff(e);
                on = 0;
            } else {
                switchOn(e);
                on = 1;
            }

            // remember choice
            offline.set(opt_name, on);

            // execute functionality
            switch(opt_name) {
                case "opt_hilight_vehicle":
                    if(on) focusVehicle(follow_vehicle);
                    else focusVehicle(null, true);
                    break;
                case "opt_imperial": // Professional Only
                    if (map_scale){
                        map_scale.remove()
                    }
                    // we need to remove and add the zoom controls so they  end up in the same position
                    zoom_controls.remove()
                    if (on) {
                        map_scale = L.control.scale({position:'bottomright', imperial:true, metric:false}).addTo(map);
                    } else {
                        map_scale = L.control.scale({position:'bottomright', imperial:false}).addTo(map);
                    }
                    zoom_controls.addTo(map);
                case "opt_haxis_hours":
                    refreshUI();
                    break;
                case "opt_daylight":
                    if(on) { 
                        nite.addTo(map);
                        startNiteUpdate(); // Amatuer
                        // Professional
                        // niteupdate = setInterval(function() {
                        //     nite.setTime();
                        // }, 60000); // Every minute
                    } else { 
                        nite.remove();
                        stopNiteUpdate(); // Amateur
                        // clearInterval(nite); // Professional
                    }
                    break;
                case "opt_hide_receivers":
                    if(on) {
                        updateReceivers([],single=false);
                        receiversHidden = true;
                    }
                    else {
                        receiversHidden = false;
                        refreshReceivers();
                    }
                    break;
                case "opt_hide_recoveries": // Recoveries only used in Professional
                        if(on) {
                            updateRecoveries([]);
                        }
                        else {
                            refreshRecoveries();
                        }
                        break;
                case "opt_hide_chase":
                    if(on) {
                        chaseCarsHidden = true;
                        deleteChase();
                    } else {
                        chaseCarsHidden = false;
                        refreshNewReceivers(true);
                    }
                    break;
                case "opt_hide_timebox":
                    if(on) {
                        timebox.classList.remove('past');
                        timebox.classList.remove('present');
                        hideElement(timebox);
                        lookanglesbox.style.top = '7px';
                    } else {
                        timebox.classList.add('present');
                        unhideElement(timebox);
                        lookanglesbox.style.top = '40px';
                    }
                    break;
                case "opt_hide_horizon":
                    if(on) {
                        showHorizonRings();
                    }
                    else {
                        hideHorizonRings();
                    }
                    break;
                case "opt_hide_titles":
                    if(on) {
                        hideTitles();
                    }
                    else {
                        showTitles();
                    }
                    break;
                case "opt_selective_sidebar":
                    sidebar_update();
                    break;
                case "opt_layers_launches": // Only used in Professional
                    if(on) {
                        map.removeLayer(launches);
                    } else {
                        map.addLayer(launches);
                    }
                    break;
                case "opt_show_aprs": // Only used in Amateur
                    clean_refresh(wvar.mode, true, false);
                    break;
                case "opt_show_testing": // Only used in Amateur
                    clean_refresh(wvar.mode, true, false);
                    break;
                case "opt_interpolate":
                    if(on) { graph_gap_size = graph_gap_size_max; }
                    else { graph_gap_size = graph_gap_size_default; }
                    clean_refresh(wvar.mode, true, false);
                    break;
            }
        });

        // Set state based on session storage
        if (offline.get(opt_name)) { 
            switchOn(e);
        }
    });

    // We are able to get GPS position on idevices, if the user allows
    // The position is displayed in top right corner of the screen
    // This should be very handly for in the field tracking
    //setTimeout(function() {updateCurrentPosition(50.27533, 3.335166);}, 5000);
    if(navigator.geolocation) {
        // if we have geolocation services, show the locate me button
        // the button pans the map to the user current location
        //if(is_mobile && !wvar.enabled) $("[function=chasecar]").show();
        // Enable the chase-car option for all browsers, not just mobile ones.
        $("[function=chasecar]").show();
        $("#locate-me,#app_name").attr('style','').click(function() {
            if(currentPosition) {
                // disable following of vehicles
                stopFollow();
                // open map
                $('.nav [function=home]').click();
                // pan map to our current location
                map.panTo(new L.LatLng(currentPosition.lat, currentPosition.lon));
            } else {
                alert("No position available");
            }
        });

        navigator.geolocation.getCurrentPosition(positionUpdateHandle);

        if(navigator.geolocation){
            navigator.geolocation.watchPosition(positionUpdateHandle, positionUpdateError);
        }
    }

    // weather feature

    // list of overlays
    var overlayList = [
        ['Global', [
            ['rainviewer', 'RainViewer'],
            ['rainviewer-coverage', 'RainViewer Coverage'],
        ]],
        ['North America', [ // Only in Professional
            ['nexrad-n0q-900913', 'NEXRAD Base Reflectivity'],
            ['goes-ir-4km-900913', 'GOES NA Infrared ~4km'],
            ['goes-wv-4km-900913', 'GOES NA Water Vapor ~4km'],
            ['goes-vis-1km-900913', 'GOES NA Visible ~1km'],
            ['q2-n1p-900913', 'Q2 1 Hour Precipitation'],
            ['q2-p24h-900913', 'Q2 24 Hour Precipitation'],
            ['q2-p48h-900913', 'Q2 48 Hour Precipitation'],
            ['q2-p72h-900913', 'Q2 72 Hour Precipitation'],
            ['q2-hsr-900913', 'MRMS Hybrid-Scan Reflectivity Composite.']
        ]]
    ];

    // generate the list of switches for each overlay
    weatherBox = document.getElementById("weatherbox");
    weatherBoxContent = weatherBox.getElementsByClassName("slimContainer")[0];
    var j;
    for(j in overlayList) {
        var region = overlayList[j][0];
        var switches = overlayList[j][1];

        weatherBoxContent.insertAdjacentHTML("beforeend", "<h4>"+region+"</h4><hr>");

        var i;
        for(i in switches) {
            var id = switches[i][0];
            var name = switches[i][1];

            var html = '<div class="row option">' +
                     '<span><b>'+name+'</b></span>' +
                     '<div class="switch off" id="sw_weather_'+id+'">' +
                     '<span class="thumb"></span>' +
                     '<input type="checkbox" id="opt_weather_'+id+'">' +
                     '</div>' +
                     '</div>';

            weatherBoxContent.insertAdjacentHTML("beforeend", html);
        }
    }

    var weatherLayer;

    // the magic that makes the switches do things
    var switches = weatherBoxContent.querySelectorAll(".switch");
    switches.forEach((e) => {
        e.addEventListener("click", () => {
            var name = e.id.replace('sw', 'opt');
            var id = name.replace("opt_weather_","");
            var on;

            try {
                map.removeLayer(weatherLayer);
            } catch (err) {};

            try {
                map.removeLayer(RainRadar);
            } catch (err) {};

            try {
                map.removeLayer(RainRadarCoverage);
            } catch (err) {};


            if(e.classList.contains('on')) {
                switchOff(e);
                on = 0;
            } else {
                switches.forEach((e) => {
                    switchOff(e);
                });
                switchOn(e);
                on = 1;
            }

            if (on) {
                if (id == "rainviewer") {
                    RainRadar.addTo(map);
                } else if (id == "rainviewer-coverage") {
                    RainRadarCoverage.addTo(map);
                } else {
                    weatherLayer = L.tileLayer('https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/' + id + '/{z}/{x}/{y}.png?' + (new Date()).getTime(), {
                        opacity: 0.6,
                        attribution: '&copy; <a href="https://mesonet.agron.iastate.edu/">Iowa Environmental Mesonet</a>'
                    }).addTo(map);
                }
            }
        });
    });

   searchForm.addEventListener("submit", () => {
        // Combined both
        var text = searchbox.value.replace(/;/g,",");
        if (isProfessional()) {
            text = text.toUpperCase();
        }
        searchbox.value = text; // update field in case it wasn't already uppercase

        if(text === wvar.query) return;

        // when running an empty search, it's probably best to reset the query mode
        wvar.query = text;
        stopFollow();
        zoomed_in = false;
        if (sondePrefix.indexOf(wvar.query) > -1) {
            wvar.zoom = false;
        } else {
            wvar.zoom = true;
        }

        clean_refresh(wvar.mode, true, true);
   });
});

function check_version(){ // Professional Only
    const updateRequest = new Request("js/version.json");
    fetch(updateRequest)
        .then(function(response){ return response.json()})
        .then(function(response){
            if (response['version'] != document.body.dataset.version) {
                
                caches.keys().then(function(names) { // wipe cache for fresh reload
                    for (let name of names)
                        caches.delete(name);
                });

                window.clearInterval(update_check)
                reload_timer = window.setTimeout(update_site, response['refresh']*1000)
                reload_end_time = new Date().getTime() +response['refresh']*1000
                update_countdown();
                countdown_interval = setInterval(update_countdown, 100);
                document.getElementById("reload_warning").style.display = "block";
            }
        })
}
function update_site(){ // Professional Only

    window.location.reload(true)
}

function check_banner(){ // Professional Only
    const bannerRequest = new Request("https://api.v2.sondehub.org/banner");
    fetch(bannerRequest)
        .then(function(response){ return response.json()})
        .then(function(response){
            if (response['banner']) {
                document.getElementsByTagName("header")[0].style.backgroundColor = "#ff6259"
                document.getElementsByTagName("header")[0].style.borderColor = "#eb3d34"
                document.getElementById("banner").innerText = response['banner']
            }
        })
}

function update_countdown(){ // Professional Only
    var date = new Date(0);
    time_remaining = (reload_end_time - new Date().getTime())/1000
    date.setSeconds(time_remaining);
    var timeString = date.toISOString().substring(11, 19); // hacky
    document.getElementById("reload_timer").innerText = timeString;
}

check_version(); // Professional Only
check_banner(); // Professional Only
update_check = setInterval(check_version, 15 * 60 * 1000) // Professional Only
load_hash(); // Professional Only
startAjax();
load(); // Professional Only
