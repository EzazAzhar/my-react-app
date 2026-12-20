pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out React application'
                checkout scm
            }
        }

        stage('Build') {
            steps {
                sh 'docker build -t my-react-app:v1 .'
            }
        }

        stage('Test') {
            steps {
                echo 'React Docker image built successfully'
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker stop react-frontend || true
                    docker rm react-frontend || true
                    docker run -d --name react-frontend -p 8084:80 my-react-app:v1
                '''
            }
        }
    }
}
