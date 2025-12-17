<?php
    $nome = $_POST ["nome"];
    $email = $_POST ["email"];
    $senha = $_POST ["senha"];

    echo "<h1> Sucesso! </h1>";
    echo "<p> O PHP leu o seguinte nome: " . $nome . "</p>";
    echo "<p> O email foi salvo com sucesso." . $email . "</p>";
    echo "<p> A senha foi salva com sucesso. " . $senha . "</p>";
?>